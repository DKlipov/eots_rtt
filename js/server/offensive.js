function offensive_prompt(msg) {
    var ops = cards[G.offensive.active_cards[0]].ops
    if (G.offensive.type === EC)
        V.prompt = `EC: ${ops} Ops. ${msg}`
    else
        V.prompt = `OC: ${ops} Ops. ${msg}`
}

P.event_then_offensive_sequence = script(`
    eval { play_event(L.c) }
    goto offensive_sequence
`)

P.offensive_sequence = script(`
    set G.offensive.stage ATTACK_STAGE
    eval {
        trigger_event("before_activation")
    }
    call choose_hq
    call activate_units
    eval {
        trigger_event("before_movement")
    }
    call move_offensive_units
    call commit_offensive
    set G.active 1-G.offensive.attacker
    call cancel_offensive
    eval {
        trigger_event("before_reaction")
    }
    eval { /* TODO - remove me later */ }

    call special_reaction
    set G.offensive.all_bh G.offensive.battle_hexes.slice()
    call define_intelligence_condition
    if (G.offensive.intelligence != SURPRISE) {
        set G.offensive.stage REACTION_STAGE
        call choose_hq
        if (G.offensive.active_hq[G.active]) {
            call activate_units
            call move_offensive_units
        }
    }
    call attack_reaction_cards
    set G.offensive.stage BATTLE_STAGE
    call apply_attack_reaction
    call broken_organic
    if (G.offensive.active_hq[1-G.offensive.attacker] && G.active === (1-G.offensive.attacker)) {
        call commit_offensive
    }
    
    set G.active G.offensive.attacker
    call battle_sequence
    eval {
        capture_landing_hexes()
    }
    eval {
        trigger_event("before_pbm")
    }
    
    set G.offensive.stage POST_BATTLE_STAGE
    set G.active 1-G.offensive.attacker
    call apply_attack_reaction
    if (G.offensive.intelligence !== SURPRISE) {
        call move_offensive_units
        set G.offensive.active_units[1-G.offensive.attacker] []
        call commit_offensive
    }
    set G.active G.offensive.attacker
    call move_offensive_units
    set G.offensive.active_units[G.offensive.attacker] []
    call commit_offensive
    set G.active 1-G.offensive.attacker
    set G.offensive.stage EMERGENCY_STAGE
    call emergency_move
`)

P.battle_sequence = script(`
    while (G.offensive.battle_hexes.length){
      set G.active G.offensive.attacker
      call choose_battle
      call prepare_battle
      set G.offensive.battle.ground_stage 0
      call broken_aa
      if (G.offensive.intelligence === INTERCEPT) {
        call execute_attack {active: G.offensive.attacker}
        call execute_attack {active: 1 - G.offensive.attacker}
        call assign_hits
      } 
      if (G.offensive.intelligence === AMBUSH) {
        call execute_attack {active: 1 - G.offensive.attacker}
        call assign_hits
        call execute_attack {active: G.offensive.attacker}
        call assign_hits
      } 
      if (G.offensive.intelligence === SURPRISE) {
        call execute_attack {active: G.offensive.attacker}
        call assign_hits
        call execute_attack {active: 1 - G.offensive.attacker}
        call assign_hits
      }
      call apply_naval_winner
      set G.active JP
      call broken_organic
      call prepare_ground_battle
      call execute_attack {active: G.offensive.attacker}
      call execute_attack {active: 1 - G.offensive.attacker}
      call assign_hits
      call apply_ground_winner
      set G.offensive.battle {}
      log ("")
    }
`)

P.choose_hq = {
    _begin() {
        if (G.offensive.active_hq[G.active]) {
            end()
            return
        }
        L.possible_units = []
        var hq_list = []
        if (G.active === G.offensive.attacker && G.offensive.type === EC) {
            L.card = G.offensive.offensive_card
        } else if (G.active !== G.offensive.attacker && G.offensive.counter_offensive_card > 0) {
            L.card = G.offensive.counter_offensive_card
        }
        if (L.card && cards[L.card].hq) {
            hq_list = cards[L.card].hq
        }
        check_supply()
        HQ_LIST.forEach((u) => {
            var piece = pieces[u]
            if (G.location[u] > LAST_BOARD_HEX) {
                return
            }
            if (piece.faction === G.active && piece.class === "hq" &&
                (!set_has(G.oos, u) || L.card === GENERAL_ADACHI)
                && (G.active === G.offensive.attacker
                    || in_range_on_map(G.location[u], piece.cr, G.offensive.battle_hexes, G.active).length)
                && (hq_list.length <= 0 || hq_list.includes(u))
            ) {
                L.possible_units.push(u)
            }
        })
        trigger_event("before_choose_hq")
        if (L.possible_units.length === 1) {
            this.choose(L.possible_units[0])
        } else if (!L.possible_units.length) {
            log(`No available HQ.`)
        }
    },
    inactive: "choose HQ",
    prompt() {
        if (!L.possible_units.length) {
            offensive_prompt(`No possible HQ to activate.`)
            button("skip")
            return
        }
        offensive_prompt(`Choose HQ.`)
        L.possible_units.forEach(action_unit)
    },
    skip() {
        push_undo()
        end()
    },
    choose(u) {
        G.offensive.active_hq[G.active] = u
        if ((G.offensive.type === EC || pieces[u].faction !== G.offensive.attacker) && L.card > 0 && cards[L.card].logistic_alt && cards[L.card].logistic_alt[0].includes(u)) {
            G.offensive.logistic = cards[L.card].logistic_alt[1]
        }
        log(`${unit_get_log_str(u)} activated.`)
        end()
    },
    unit(u) {
        push_undo()
        this.choose(u)
    },
}

function apply_inter_service() {
    if (!G.inter_service[G.active]) {
        return
    }
    var service = null
    G.offensive.active_units[G.active].forEach(u => {
        var piece = pieces[u]
        if (piece.service === "army" || piece.service === "navy") {
            service = piece.service
        }
    })
    if (!service) {
        return
    }
    const rival_service = service === "army" ? "navy" : "army"
    L.allowed_units = L.allowed_units.filter(i => pieces[i].service !== rival_service)
}


function mark_ground_reaction_hexes(location) {
    if (get_map_data(location).island) {
        return
    }
    const queue = [location]
    const distance_map = [location, 0]
    for (var i = 0; i < queue.length; i++) {
        var item = queue[i]
        var base_distance = map_get(distance_map, item)
        var nh_list = get_near_hexes(item)
        for (var j = 0; j < nh_list.length; j++) {
            var nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            var distance = base_distance + get_ground_move_cost(nh, item, G.active)//to correct distance processing with backward tracing
            if (distance > G.offensive.ground_move_distance
                || distance >= map_get(distance_map, nh, 100)
                || (G.supply_cache[nh] & ((JP_GROUND_UNITS | JP_HQ_UNITS | JP_AIR_UNITS) << G.offensive.attacker))
                || set_has(G.offensive.battle_hexes, nh)) {
                continue
            }
            map_set(distance_map, nh, distance)
            G.supply_cache[nh] |= HEX_TEMP_FLAG3
            if (distance < G.offensive.ground_move_distance) {
                queue.push(nh)
            }
        }
    }
}

function mark_asp_reaction_hexes(hex) {
    if (!get_map_data(hex).coastal) {
        return
    }
    const asp_capable = is_hex_asp_capable(hex)
    const naval_present = is_faction_naval_units(hex, G.offensive.attacker)
    const location = hex
    G.supply_cache[location] |= HEX_TEMP_FLAG1
    const queue = [location]
    const distance_map = [location, 0]
    const range = G.offensive.naval_move_distance
    for (var i = 0; i < queue.length; i++) {
        var item = queue[i]
        const distance = map_get(distance_map, item) + 1
        var nh_list = get_near_hexes(item)
        for (var j = 0; j < nh_list.length; j++) {
            var nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            if (distance > range
                || !(get_map_data(item).edges_int & WATER << 5 * j)
                || distance >= map_get(distance_map, nh, 100)) {
                continue
            }
            if (distance < G.offensive.naval_move_distance) {
                queue.push(nh)
            }
            map_set(distance_map, nh, distance)
            G.supply_cache[nh] |= HEX_TEMP_FLAG1
            if (asp_capable && (!naval_present || is_faction_naval_units(nh, 1 - G.offensive.attacker))) {
                G.supply_cache[nh] |= HEX_TEMP_FLAG2
            }
        }
    }
}

function get_reaction_able_units() {
    clear_supply_cache(CLEAN_ATTACK_ZONE_MASK)
    G.offensive.battle_hexes.forEach(hex => {
        mark_asp_reaction_hexes(hex)
        mark_ground_reaction_hexes(hex)
    })
    const has_asp = get_asp_limit(G.active) && G.offensive.counter_offensive_card !== MATADOR
    for_each_unit_on_map((u, piece) => {
        if (piece.faction === G.active && piece.class === "ground" && G.supply_cache[G.location[u]] & HEX_TEMP_FLAG3 && !globalThis.RTT_FUZZER) {
            set_add(L.reaction_able_units, u)
        } else if (piece.faction === G.active && piece.class === "ground" && G.supply_cache[G.location[u]] & HEX_TEMP_FLAG2 && has_asp && !piece.organic && !globalThis.RTT_FUZZER) {
            set_add(L.asp_ground_units, u)
        } else if (piece.faction === G.active && piece.class === "naval" && G.supply_cache[G.location[u]] & HEX_TEMP_FLAG1) {
            set_add(L.reaction_able_units, u)
        } else if (piece.faction === G.active && piece.class === "ground" && G.supply_cache[G.location[u]] & HEX_TEMP_FLAG2 && piece.organic && !globalThis.RTT_FUZZER) {
            set_add(L.reaction_able_units, u)
        }
    })
}

function get_activatable_units(hq, hq_supply_type) {
    var faction = pieces[hq].faction
    const result = []
    L.reaction_able_units = []
    L.asp_ground_units = []
    const reaction_movement = G.offensive.stage === REACTION_STAGE
    if (reaction_movement) {
        get_reaction_able_units()
    }
    clear_supply_cache(CLEAN_ATTACK_ZONE_MASK)
    mark_activation_zone(hq)
    L.cv_reaction_hex_map = []
    L.air_reaction_hex_map = []
    L.move_data = {}
    G.offensive.battle_hexes.forEach(h => mark_attack_zone(h, G.active === AP ? 2 : 3))
    var hump = is_event_active(events.HUMP)
    if (faction === AP && (G.supply_cache[KUNMING] & HEX_TEMP_FLAG3
            || hump && (G.supply_cache[JARHAT] & HEX_TEMP_FLAG3)
            || hump && (G.supply_cache[DACCA] & HEX_TEMP_FLAG3))
        || hump && (G.supply_cache[LEDO] & HEX_TEMP_FLAG3)) {
        G.supply_cache[CHINA_BOX] |= HEX_TEMP_FLAG3
    } else {
        G.supply_cache[CHINA_BOX] &= CLEAN_ATTACK_ZONE_MASK
    }
    var reaction_escort = []
    var reaction_cv = []
    for (var i = 1; i < pieces.length; i++) {
        var piece = pieces[i]
        var loc = G.location[i]
        var allowed_to_act = piece.supply & hq_supply_type
            && G.supply_cache[loc] & HEX_TEMP_FLAG3
            && piece.class !== "hq"
            && (piece.class !== "ground" || !set_has(G.offensive.battle_hexes, loc))
            && !set_has(G.offensive.active_units[G.active], i)
            && (!set_has(G.oos, i) || L.card === GENERAL_ADACHI)
        if (allowed_to_act && (!reaction_movement || is_unit_reaction_able(i) && !is_b29_bombed(piece))) {
            set_add(result, i)
            if (is_cv_unit(piece)) {
                reaction_cv.push(i)
            }
        } else if (allowed_to_act && piece.class === "naval" && is_cv_reaction_able(i)) {
            if (is_cv_unit(piece)) {
                set_add(result, i)
                reaction_cv.push(i)
            } else {
                reaction_escort.push(i)
            }
        }
    }
    if (reaction_cv.length && reaction_escort.length) {
        reaction_escort.forEach(u => set_add(result, u))
    }
    return result
}

function is_b29_bombed(piece) {
    return piece.b29 && (G.b29u & (B29_BOMBED << piece.b29)) && !is_faction_units(G.location[piece.u], JP)
}

function is_unit_reaction_able(i) {
    return set_has(L.reaction_able_units, i)
        || set_has(L.asp_ground_units, i) && (pieces[i].asp === 1 || set_has(G.reduced, i) && pieces[i].aspr === 1)
        || is_air_reaction_able(i)
}

function is_cv_reaction_able(u) {
    const piece = pieces[u]
    if (piece.class !== "naval") {
        return false
    }
    const location = G.location[u]
    const cached = map_get(L.cv_reaction_hex_map, location)
    if (cached === 1) {
        return true
    } else if (cached === 0) {
        return false
    }
    const queue = [location]
    const distance_map = [location, 0]
    const range = G.offensive.naval_move_distance
    for (var i = 0; i < queue.length; i++) {
        var item = queue[i]
        const distance = map_get(distance_map, item) + 1
        var nh_list = get_near_hexes(item)
        for (var j = 0; j < nh_list.length; j++) {
            var nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            if (distance > range
                || !(get_map_data(item).edges_int & WATER << 5 * j)
                || distance >= map_get(distance_map, nh, 100)) {
                continue
            }
            if (distance < range) {
                queue.push(nh)
            }
            map_set(distance_map, nh, distance)
            if (G.supply_cache[nh] & HEX_TEMP_FLAG1) {
                map_set(L.cv_reaction_hex_map, location, 1)
                return true
            }
        }
    }
    map_set(L.cv_reaction_hex_map, location, 0)
    return false
}

function is_air_reaction_able(u) {
    const piece = pieces[u]
    if (piece.class !== "air" || !piece.br) {
        return false
    }
    var range = piece.parenthetical ? piece.br : piece.ebr
    const location = G.location[u]
    const cached = map_get(L.air_reaction_hex_map, location)
    if (cached && cached <= range) {
        return true
    }
    if (target_in_battle_range(range, location, G.offensive.battle_hexes)) {
        map_set(L.air_reaction_hex_map, location, range)
        return true
    }
    var selected = [location]

    var leg_limit = G.offensive.air_move_distance
    var queue = [location]
    var leg_distance = 1
    var distance_incr_i = 0
    for (var i = 0; i < queue.length; i++) {
        var item = queue[i]
        var nh_list = map_get(AIRFIELD_LINKS, item, [])
        var j = 1
        while (j < nh_list.length && nh_list[j] <= range) {
            var nh = nh_list[j - 1]
            if (set_has(selected, nh) || !(is_space_controlled(nh, G.active))) {
                j += 2
                continue
            }
            set_add(selected, nh)
            if (nh !== AIR_FERRY && !is_faction_units(nh, 1 - G.active) && !set_has(G.offensive.battle_hexes, nh) &&
                target_in_battle_range(range, nh, G.offensive.battle_hexes)) {
                map_set(L.air_reaction_hex_map, location, range)
                return true
            }
            if (leg_distance < leg_limit) {
                queue.push(nh)
            }
        }
        if (i >= distance_incr_i) {
            leg_distance++
            distance_incr_i = queue.length - 1
        }
    }
    map_set(L.air_reaction_hex_map, location, 0)
    return false
}

function get_kwai_modifier(hq) {
    if (hq.faction === AP) {
        return 0
    }
    if (is_space_controlled(RANGOON, JP) && is_event_active(events.KWAI_RIVER_BRIDGE)) {
        return 1
    } else if (is_space_controlled(RANGOON, AP) && !is_event_active(events.KWAI_RIVER_BRIDGE)) {
        return -1
    }
}

function log_units_activated() {
    var activated = G.offensive.active_units[G.active].length
    var limit = G.offensive.logistic + L.hq_bonus
    if (activated) {
        log(`Activated ^${activated} units|${format_units(G.offensive.active_units[G.active])}^, ${limit} limit.`)
    } else {
        log(`No units activated.`)
    }
}

function is_event_offensive(event) {
    return G.offensive.active_cards[0] === event && G.offensive.type === EC && G.active === cards[event].faction
}

P.activate_units = {
    _begin() {
        if (G.active === G.offensive.attacker && G.offensive.type === EC && cards[G.offensive.offensive_card].hq) {
            L.card = G.offensive.offensive_card
        } else if (G.active !== G.offensive.attacker && G.offensive.counter_offensive_card > 0 && cards[G.offensive.counter_offensive_card].hq) {
            L.card = G.offensive.counter_offensive_card
        }

        var hq = G.offensive.active_hq[G.active]
        if (!hq) {
            log_units_activated()
            end()
            return
        }
        var piece = pieces[hq]
        check_supply()
        L.supply = {}
        if ((piece.service === "joint" || piece.service === "us") && !check_hq_in_supply(hq, piece, US_SUPPLIED_HEX, true)) {
            L.joint_disadvantage = 1
            log(">-1 activation (US Line of Communication).")
        }
        L.supply = 0
        L.possible_units = get_activatable_units(hq, pieces[hq].supply)
        L.kwai = get_kwai_modifier(pieces[hq])
        trigger_event("before_unit_activation")
        if (!L.possible_units.length) {
            log_units_activated()
            end()
            return
        } else {
            this.update_possible_units()
        }
        L.undo = 0
    },
    inactive: "activate units",
    prompt() {
        var too_much = G.offensive.active_units[G.active].length - (G.offensive.logistic + L.hq_bonus)
        var hint = `${G.offensive.logistic} + ${L.hq_bonus}`
        if (too_much > 0) {
            hint = "Too many units selected"
        }
        if (too_much === 0 || L.allowed_units.length === 0) {
            hint = "Done"
            button("done")
        } else if (too_much <= 0) {
            button("skip")
        }
        offensive_prompt(`Activate units: ${G.offensive.active_units[G.active].length} of  ${G.offensive.logistic + L.hq_bonus} (${hint}).`)

        if (!globalThis.RTT_FUZZER || too_much < 0) {
            L.allowed_units.forEach(action_unit)
        }
        if (!globalThis.RTT_FUZZER) {
            G.offensive.active_units[G.active].forEach(u => unselect_unit(u))
        }

    },
    update_possible_units() {
        L.allowed_units = L.possible_units.filter(u => !set_has(G.offensive.active_units[G.active], u))
        L.hq_bonus = pieces[G.offensive.active_hq[G.active]].cm
        if (L.joint_disadvantage) {
            L.hq_bonus -= 1
        }
        if (L.kwai && G.offensive.active_units[G.active].some(u => KWAI_HQ_MOD.includes(get_map_data(G.location[u]).region))) {
            L.hq_bonus += L.kwai
        }
        if (G.offensive.stage === REACTION_STAGE && L.asp_ground_units) {
            var asp_used = G.offensive.active_units[G.active].some(u => set_has(L.asp_ground_units, u))
            if (asp_used) {
                L.allowed_units = L.allowed_units.filter(u => !set_has(L.asp_ground_units, u))
            }
        }
        apply_inter_service()
        trigger_event("after_unit_activation")
    },
    unit(u) {
        if (!L.undo) {
            push_undo()
            L.undo = 1
        }
        if (set_has(G.offensive.active_units[G.active], u)) {
            set_delete(G.offensive.active_units[G.active], u)
        } else {
            set_add(G.offensive.active_units[G.active], u)
        }
        this.update_possible_units()
    },
    skip() {
        this.done()
    },
    done() {
        push_undo()
        if (L.kwai && G.offensive.active_units[G.active].some(u => KWAI_HQ_MOD.includes(get_map_data(G.location[u]).region))) {
            log(`>${L.kwai > 0 ? "+" : ""}${L.kwai} activation (Bridge over the River Kwai).`)
        }
        log_units_activated()
        end()
    },
}

function could_unit_stop_here(u) {
    if (G.offensive.stage === POST_BATTLE_STAGE) {
        return false
    }
    var piece = pieces[u]
    if (piece.class === "air") {
        return true
    }
    var loc = G.location[u]
    return is_space_controlled(loc, piece.faction) && get_map_data(loc).port
}

function could_stack_stop_here() {
    if (G.offensive.stage === POST_BATTLE_STAGE) {
        return false
    }
    if (L.move_data.is_air_present) {
        return could_air_stop_here()
    }
    if (L.move_data.is_ground_present && !L.move_data.is_naval_present) {
        return true
    }
    var location = G.location[G.active_stack[0]]
    if (!L.move_data.battle_range && G.offensive.stage === REACTION_STAGE) {
        return set_has(G.offensive.battle_hexes, location)
    }
    return set_has(G.offensive.battle_hexes, location) || set_has(G.offensive.landing_hexes, location) || is_space_controlled(location, G.active) && get_map_data(location).port
}

function could_air_stop_here() {
    if (!L.move_data.is_air_present || G.active_stack.length <= 0 || G.offensive.stage === POST_BATTLE_STAGE) {
        return false
    }
    var location = G.location[G.active_stack[0]]
    return set_has(G.offensive.battle_hexes, location) || is_space_controlled(location, G.active) && get_map_data(location).airfield
}


function create_battle_hex(hex, log) {
    if (set_has(G.offensive.battle_hexes, hex)) {
        return
    }
    if (!G.offensive.battle_names.includes(hex)) {
        G.offensive.battle_names.push(hex)
    }
    set_delete(G.offensive.landing_hexes, hex)
    set_add(G.offensive.battle_hexes, hex)
}

function get_bh_str(hex) {
    return `${String.fromCharCode(65 + G.offensive.battle_names.indexOf(hex))} (${hex_get_log_str(hex)})`
}

function create_landing_hex(hex) {
    if (set_has(G.offensive.landing_hexes, hex) || set_has(G.offensive.battle_hexes, hex) || !get_map_data(hex).named) {
        return
    }
    G.offensive.battle_names.push(hex)
    set_add(G.offensive.landing_hexes, hex)
}

const ALWAYS_SHOW_BUTTONS = ["no_move", "con_eliminate"]

function get_move_buttons() {
    var result = []
    var eliminate_p = G.offensive.stage === POST_BATTLE_STAGE && L.allowed_hexes.length === 0 && G.active_stack.length === 1
    var no_move_p = could_stack_stop_here()
    if (G.offensive.stage === ATTACK_STAGE && pieces[G.active_stack[0]].parenthetical && L.move_type === ANY_MOVE) {
        result.push("extended_air")
    }
    if (G.offensive.stage === ATTACK_STAGE && (L.move_data.move_type & STRAT_MOVE) && L.move_type === ANY_MOVE) {
        result.push("strat_move")
    }
    if (G.offensive.stage === ATTACK_STAGE && (L.move_data.move_type & AMPH_MOVE) && L.move_type === ANY_MOVE) {
        result.push("amphibious")
    }
    if (G.offensive.stage === ATTACK_STAGE && L.move_data.move_type & GROUND_MOVE && L.move_type === ANY_MOVE) {
        result.push("ground_move")
    }
    if (L.move_type === GROUND_MOVE && map_get(G.offensive.paths, G.active_stack[0], [0]).length > 3) {
        result.push("stop")
    }
    if ((L.move_type === ANY_MOVE && !L.spec_move)) {
        result.push("no_move")
    }
    if (G.offensive.stage === ATTACK_STAGE && L.move_data.location && get_map_data(L.move_data.location).coastal
        && G.offensive.barges && L.move_type === ANY_MOVE
        && G.offensive.barges > 1 && array_count(G.active_stack, u => pieces[u].class === "ground") === 1) {
        result.push("barges")
    }

    if (!no_move_p && eliminate_p) {
        result.push("con_eliminate")
    }
    return result
}

function after_unit_move() {
    var curr_path = map_get(G.offensive.paths, G.active_stack[0], [0, 0, 0])
    var hex = curr_path[curr_path.length - 1]
    if (set_has(G.offensive.battle_hexes, hex) && G.offensive.stage === REACTION_STAGE) {
        var turnd = []
        G.offensive.active_units[G.offensive.attacker].forEach(u => {
            if (map_has(G.offensive.committed, u) && G.location[u] === hex) {
                map_delete(G.offensive.committed, u)
                turnd.push(u)
            }
        })
        if (turnd.length) {
            log(`>>${units_str(turnd)} turned back to battle hex ${get_bh_str(hex)}.`)
        }
    }
    if (is_faction_units(hex, 1 - G.active) && G.active === G.offensive.attacker && G.offensive.stage === ATTACK_STAGE) {
        create_battle_hex(hex)
    } else if (!is_space_controlled(hex, G.active) && curr_path[0] & AMPH_MOVE) {
        create_landing_hex(hex)
    }
    if (G.offensive.stage === POST_BATTLE_STAGE) {
        G.active_stack.forEach(u => set_delete(G.offensive.active_units[pieces[u].faction], u))
    }
}

P.move_to = script(`
      set L.active G.active_stack
      eval {
        after_unit_move()
      }
      call confirm_aa
      call choose_attack_hex {move_hexes: L.L.allowed_hexes}
      call prepare_disengagement
      eval {
        trigger_event("after_unit_move")
      }
      set L.L.allowed_hexes []
      set G.active_stack []
      `)


P.confirm_aa = {
    _begin() {
        var path = map_get(G.offensive.paths, G.active_stack[0], [0])
        if (G.offensive.stage === POST_BATTLE_STAGE
            || !(path[0] & AMPH_MOVE)
            || get_distance(path[2], path[path.length - 1]) > 5) {
            end()
            return
        }
    },
    inactive: "confirm move",
    prompt() {
        offensive_prompt(`Confirm Amphibious Assault (${L.L.L.move_data.asp_points} ASP used).`)
        button("confirm")
    },
    confirm() {
        end()
    },
}

P.move_offensive_units = {
    _begin() {
        L.logged = G.offensive.stage !== POST_BATTLE_STAGE
        L.log = []
        var clear_path = []
        map_for_each(G.offensive.paths, (u, path) => {
            if (pieces[u].faction === G.active && path[0] & GROUND_DISENGAGEMENT) {
                clear_path.push(u)
            }
        })
        clear_path.forEach(u => map_delete(G.offensive.paths, u))
        L.move_data = {}
        L.move_type = ANY_MOVE
        L.movable_units = []
        L.allowed_hexes = []
        if (G.offensive.stage === POST_BATTLE_STAGE) {
            G.offensive.organic = []
        }
        L.move_cache = []
        G.offensive.active_units[G.active].forEach(u => {
            if (!unit_on_board(u) && G.location[u] !== CHINA_BOX
                || G.offensive.stage === POST_BATTLE_STAGE && (pieces[u].class === "ground" && !set_has(G.offensive.ground_pbm, u) || map_get(G.offensive.paths, u, [0])[0] & STRAT_MOVE)
                || G.offensive.stage === REACTION_STAGE && set_has(G.offensive.battle_hexes, G.location[u]) && !pieces[u].br
                || G.offensive.stage === ATTACK_STAGE && map_has(G.offensive.paths, u)) {
                return
            }
            set_add(L.movable_units, u)
        })
        L.max_movable = L.movable_units.length
        if (L.movable_units.length <= 0) {
            end()
        }
        if (G.offensive.stage === POST_BATTLE_MOVE && G.active === G.offensive.attacker) {
            call("retreat")
        }
    },
    inactive: "move units",
    prompt() {
        if (G.active_stack.length) {
            offensive_prompt(`Move ${units_str(G.active_stack)}.`)
        } else if (G.offensive.stage === POST_BATTLE_STAGE) {
            offensive_prompt(`${units_str(L.movable_units)} must make a post battle move.`)
        } else {
            offensive_prompt(`Move ${units_str(L.movable_units)}.`)
        }

        if (G.active_stack.length === 0 && G.offensive.stage === POST_BATTLE_STAGE) {
            button("skip_pbm")
        } else if (G.active_stack.length === 0 &&
            (G.offensive.stage === ATTACK_STAGE
                || G.offensive.stage === REACTION_STAGE && !G.active_stack.length && !L.movable_units.some(u => !set_has(G.offensive.battle_hexes, G.location[u]))
            )) {
            if (L.movable_units.length) {
                button("skip")
            } else {
                button("done")
            }
        }

        if (G.active_stack.length === 0) {
            L.movable_units.forEach(action_unit)
        } else {
            var buttons = get_move_buttons()
            if (buttons.length) {
                buttons.forEach(b => button(b))
            }
            buttons.forEach(b => {
                if (ALWAYS_SHOW_BUTTONS.includes(b))
                    button(b)
            })
            if (G.offensive.stage === ATTACK_STAGE && pieces[G.active_stack[0]].class === "air") {
                action_box(TURN_BOX + G.turn + 1)
            }
            if (G.offensive.stage === ATTACK_STAGE && G.offensive.organic.length > 0 && G.active_stack.find(u => G.offensive.organic.includes(u))) {
                button("no_organic")
            }
            let loc = G.location[G.active_stack[0]]
            if (L.move_type === ANY_MOVE) {
                L.movable_units
                    .forEach(u => {
                        if (loc === G.location[u]
                            && !L.move_data.is_air_present
                            && pieces[u].class !== "air"
                            && L.move_type !== BARGES_MOVE
                            && !set_has(G.active_stack, u))
                            action_unit(u)
                    })
                G.active_stack.forEach(u => unselect_unit(u))
            }
        }
        // for (let i = 0; i < L.allowed_hexes.length; i += 2) {
        //     action_hex(L.allowed_hexes[i])
        // }
        button("move")
        if (G.active_stack.length > 0 && G.offensive.stage === POST_BATTLE_STAGE) {
            button("eliminate_pbm")
        }
        if (L.move_data.is_air_present && !set_has(G.offensive.battle_hexes, L.move_data.location)) {
            get_air_attack_hex().forEach(h => {
                action_hex(h)
            })
        }
    },
    advanced_move() {
        L.spec_move = 1
    },
    _resume() {
        if (L.movable_units.length <= 0) {
            this.done()
        }
    },
    no_organic() {
        G.offensive.organic.pop()
        G.offensive.organic.pop()
        L.move_data = get_move_data()
    },
    eliminate_pbm() {
        this.con_eliminate()
        this._resume()
    },
    con_eliminate() {
        G.active_stack.forEach(u => eliminate(u))
        G.active_stack = []
    },
    turn_box(h) {
        push_undo()
        G.active_stack.forEach(u => displace_to_turn(u, 1, true))
        G.active_stack = []
        L.allowed_hexes = []
        L.move_data = {}
        L.move_type = ANY_MOVE
        L.spec_move = 0
        if (L.movable_units.length <= 0) {
            end()
        }
    },
    extended_air() {
        set_mt(AIR_EXTENDED_MOVE)
    },
    barges() {
        set_mt(BARGES_MOVE)
    },
    strat_move() {
        set_mt(STRAT_MOVE)
    },
    amphibious() {
        set_mt(AMPH_MOVE)
    },
    ground_move() {
        set_mt(GROUND_MOVE)
    },
    unit(u) {
        var piece = pieces[u]
        if (set_has(G.active_stack, u)) {
            if (piece.organic && G.offensive.organic.includes(u) && G.offensive.stage !== POST_BATTLE_STAGE) {
                var ind = G.offensive.organic.indexOf(u)
                if (piece.class === "ground") {
                    ind -= 1
                }
                array_delete(G.offensive.organic, ind + 1)
                array_delete(G.offensive.organic, ind)
            }
            set_delete(G.active_stack, u)
            set_add(L.movable_units, u)
            if (G.active_stack.length) {
                L.move_data = get_move_data()
            } else {
                L.move_data = {}
            }
            if (G.active_stack.length === 0) {
                G.undo.pop()
            }
            return
        }
        if (G.active_stack.length === 0) {
            push_undo()
        }

        if (piece.organic) {
            var pairs = G.active_stack.filter(au => pieces[au].organic && pieces[au].class !== piece.class && !G.offensive.organic.includes(au))
            var a = -1
            var b
            if (pairs.length && piece.class === "naval") {
                a = u
                b = pairs[0]

            } else if (pairs.length) {
                b = u
                a = pairs[0]
            }
            if (a >= 0) {
                G.offensive.organic.push(a)
                G.offensive.organic.push(b)
            }
        }
        set_add(G.active_stack, u)
        var path = map_get(G.offensive.paths, u, [ANY_MOVE, 0, G.location[u]])
        if (path[0] & BARGES_MOVE) {
            L.move_type = BARGES_MOVE
        }
        map_set(G.offensive.paths, u, path)
        L.move_data = get_move_data()
        set_delete(L.movable_units, u)
    },
    stop() {
        var path = object_copy(map_get(G.offensive.paths, G.active_stack[0]))
        G.active_stack.forEach(u => map_get(G.offensive.paths, u, []).length = 3)
        move_units(G.active_stack, path)
        L.log.forEach(r => log(r))
        L.move_type = ANY_MOVE
        L.spec_move = 0
        call("move_to", {hex: path[path.length - 1]})
    },
    move(nul, curr_path) {
        if (!curr_path) {
            this.no_move()
            return
        }
        if (!L.logged) {
            L.logged = 1
            log(`${side_get_log_str(G.active)} post battle move:`)
        }
        var hex = curr_path[curr_path.length - 1]
        if (L.move_type === GROUND_MOVE) {
            var log_l = G.log.length
            var int = G.offensive.zoi_intelligence_modifier
            move_units(G.active_stack, curr_path)
            G.log.length = log_l
            if (ground_move_completed(hex, G.active)) {
                this.stop()
                if (!int && G.offensive.zoi_intelligence_modifier) {
                    log("#IIntelligence rolls -2")
                }
            }
            return
        }

        if (L.move_type === BARGES_MOVE) {
            G.offensive.barges = 1
            log(`Barges ability used.`)
        }

        if (curr_path[0] & AMPH_MOVE && G.offensive.stage === REACTION_STAGE) {
            L.move_type = AMPH_MOVE
            G.asp[R][1] += L.move_data.asp_points
            G.offensive.r_asp += L.move_data.asp_points
        } else if (curr_path[0] & AMPH_MOVE && G.offensive.stage !== POST_BATTLE_STAGE &&
            (!get_map_data(hex).port || !is_space_controlled(hex, R) || is_faction_units(hex, 1 - R) || (L.move_type === AMPH_MOVE))
            && L.move_data.asp_points) {
            L.move_type = AMPH_MOVE
            G.asp[R][1] += L.move_data.asp_points
        }
        move_units(G.active_stack, curr_path)
        if (G.offensive.organic.length && G.active_stack.some(u => G.offensive.organic.includes(u))) {
            G.active_stack.forEach(u => {
                var index = G.offensive.organic.indexOf(u)
                if (index >= 0 && pieces[u].class === "naval") {
                    log(`>>Organic tr. ${unit_get_log_str(G.offensive.organic[index])} with ${unit_get_log_str(G.offensive.organic[index + 1])}`)
                }
            })
        }
        L.move_type = ANY_MOVE
        L.spec_move = 0
        call("move_to", {hex})
    },
    action_hex(hex) {
        attack_hex(hex)
        G.active_stack = []
        L.allowed_hexes = []
        L.move_data = {}
        L.move_type = ANY_MOVE
        L.spec_move = 0
        if (L.movable_units.length <= 0) {
            end()
        }
        return
    },
    no_move() {
        call("move_to", {hex: G.location[G.active_stack[0]]})
    },
    skip_pbm() {
        this.skip()
    },
    skip() {
        push_undo()
        this.done()
    },
    done() {
        G.offensive.active_units[R]
            .forEach(u => {
                if (!map_has(G.offensive.paths, u))
                    map_set(G.offensive.paths, u, [ANY_MOVE, 0, G.location[u]])
            })
        if (G.offensive.stage === POST_BATTLE_STAGE) {
            G.offensive.active_units[R] = []
        }
        G.active_stack = []
        end()
    },
}

function ground_move_completed(hex, faction) {
    if (should_ground_move_stop(hex, faction)) {
        return true
    }
    L.move_data = get_move_data()
    compute_ground_move_hexes()
    var result = L.allowed_hexes.length === 0
    L.allowed_hexes = []
    return result
}

function set_mt(mt) {
    L.move_type = mt
    L.move_data = get_move_data()
}

function get_air_attack_hex() {
    var result = []
    if (G.offensive.stage === POST_BATTLE_STAGE || !G.active_stack.length) {
        return result
    }
    L.move_data = get_move_data()
    if (!L.move_data.battle_range) {
        G.offensive.active_units[G.active].forEach(u => {
            var piece = pieces[u]
            var bh = map_get(G.offensive.committed, u)
            if (G.location[u] === L.move_data.location && piece.br && piece.class === "naval" && bh) {
                set_add(result, bh)
            }
        })
        if (L.move_data.is_ground_present) {
            return []
        }
    } else {
        return compute_air_commit_hexes()
    }
    return result
}

P.choose_attack_hex = {
    _begin() {
        if (!G.active_stack || G.active_stack.some(u => pieces[u].class === "ground")) {
            end()
            return
        }
        var hex = G.location[G.active_stack[0]]
        var escort = G.offensive.active_units[G.active].some(u => {
            var piece = pieces[u]
            return G.location[u] === hex && piece.br && piece.class === "naval"
        })
        var battle_range = L.L.L.move_data.battle_range
        var path = map_get(G.offensive.paths, G.active_stack[0], [0, 0, 0])
        if (L.L.L.move_data.is_air_present && path[2] === path[path.length - 1] && G.offensive.stage !== REACTION_STAGE) {
            end()
            return
        }
        var moved_to_bh = set_has(G.offensive.battle_hexes, hex) && !set_has(G.offensive.battle_hexes, path[2])
        var distant_attack =
            (battle_range || escort)
            && G.active_stack.length >= 1
            && G.offensive.stage !== POST_BATTLE_STAGE
            && (G.offensive.stage === REACTION_STAGE || !is_b29_bombed(pieces[G.active_stack[0]]))
        if (!distant_attack || moved_to_bh) {
            end()
            return
        }

        L.allowed_hexes = get_air_attack_hex()
        if (G.offensive.stage === REACTION_STAGE && set_has(G.offensive.battle_hexes, path[2])) {
            this.attack_hex(path[2])
        } else if (L.allowed_hexes.length <= 0 && G.offensive.stage !== REACTION_STAGE) {
            G.active_stack = []
            end()
        }
    },
    inactive: "assign units to attack",
    prompt() {
        var could_pass = could_stack_stop_here() && G.offensive.stage === ATTACK_STAGE
        if (!L.move_data.battle_range) {
            offensive_prompt(`Assign ${units_str(G.active_stack)} to escort (defense strength only).`)
        } else {
            offensive_prompt(`Assign ${units_str(G.active_stack)} to battle.`)
            if (!could_pass && G.offensive.stage === REACTION_STAGE && L.allowed_hexes.length === 0)
                V.prompt += " (Reaction units must be assigned to battle)."
        }

        if (could_pass || globalThis.RTT_FUZZER) {
            button("skip")
        }
        for (let i = 0; i < L.allowed_hexes.length; i += 1) {
            action_hex(L.allowed_hexes[i])
        }
    },
    skip() {
        L.allowed_hexes = []
        G.active_stack = []
        end()
    },
    attack_hex(hex) {
        attack_hex(hex)
        G.active_stack = []
        end()
    },
    action_hex(hex) {
        this.attack_hex(hex)
    },
}

function attack_hex(hex) {
    if (is_faction_units(hex, 1 - G.active)) {
        create_battle_hex(hex)
    }
    var cv = []
    var non_cv = []
    G.active_stack.forEach(u => {
        if (is_cv_unit(pieces[u])) {
            set_add(cv, u)
            commit_to_attack(u, hex)
        } else {
            set_add(non_cv, u)
        }
    })
    var distant = G.active_stack.slice()
    if (non_cv.length && !cv.length) {
        non_cv.forEach(u => commit_to_attack(u, hex))
    }
    log(`>${units_str(distant)} attack ${hex_get_log_str(hex)}.`)
}

P.check_overstacking = {
    _begin() {
        var remove_flag = G.offensive.stage === EVENT_STAGE || G.offensive.stage === EMERGENCY_STAGE || G.offensive.stage === POST_BATTLE_STAGE && G.active === G.offensive.attacker
        if (!remove_flag) {
            goto("notify_overstacking")
            return
        }
        if (init_overstack_check(false, G.active)) {
            end()
            return
        }
        L.hexes = []
        L.allowed_units.forEach(u => set_add(L.hexes, G.location[u]))
        if (L.allowed_units.length) {
            log(`${side_get_log_str(G.active)} displaced overstacked units:`)//could be elliminated or displaced to turn track
        }
    },
    inactive: "check stacking",
    prompt() {
        prompt(`Remove excess units from overstacked hexes.`)
        L.allowed_units.forEach(action_unit)
        if (L.allowed_units.length === 0) {
            button("done")
        }
    },
    done() {
        push_undo()
        end()
    },
    unit(u) {
        push_undo()
        var location = G.location[u]
        if (set_has(G.oos, u)) {
            eliminate(u)
        } else {
            displace_to_turn(u, pieces[u].class === "naval" ? 1 : 2, true)
        }
        set_delete(L.allowed_units, u)
        var still_overstack = is_overstack(location, u, 0)
        if (!still_overstack && pieces[u].class === "naval") {
            L.allowed_units = L.allowed_units.filter(u => G.location[u] !== location || pieces[u].class !== "naval")
        } else if (!still_overstack && pieces[u].class === "ground") {
            L.allowed_units = L.allowed_units.filter(u => G.location[u] !== location || pieces[u].class !== "ground")
        } else if (!still_overstack && pieces[u].class === "air") {
            L.allowed_units = L.allowed_units.filter(u => G.location[u] !== location || pieces[u].class !== "air")
        } else if (still_overstack && pieces[u].class === "air") {
            var air_present = L.allowed_units.filter(u => G.location[u] === location && pieces[u].class === "air").length
            if (!air_present) {
                L.ground_units.forEach(u => {
                    if (G.location[u] === location) {
                        set_add(L.allowed_units, u)
                    }
                })
            }
        }
    }
}

P.notify_overstacking = {
    _begin() {
        init_overstack_check(true, G.active)
        L.hexes = []
        L.allowed_units.forEach(u => set_add(L.hexes, G.location[u]))
        if (!L.hexes.length) {
            end()
        }
    },
    inactive: "check stacking",
    prompt() {
        prompt(`Warning: Overstacked units in ${format_hexes(L.hexes, " and ")}.`)
        button("done")
    },
    done() {
        push_undo()
        end()
    },
}


function compute_possible_battle_hexes() {
    const unit_ranges = []
    const selected_units = []
    const selected_hexes = []
    L.possible_hexes = selected_hexes
    L.possible_units = selected_units
    const new_battle_allowed = G.offensive.type === EC || G.offensive.battle_hexes.length <= 0
    G.offensive.active_units[G.active].forEach(u => {
        if (!pieces[u].br) {
            return
        }
        const location = G.location[u]
        var piece = pieces[u]
        var path = map_get(G.offensive.paths, u)
        var range = pieces[u].ebr ? pieces[u].ebr : pieces[u].br
        if (pieces[u].parenthetical) {
            range = pieces[u].br
        }
        var committed = map_get(G.offensive.committed, u, 0)
        if (map_has(G.offensive.committed, u) && (set_has(G.offensive.battle_hexes, committed) || set_has(G.offensive.landing_hexes, committed)) ||
            path[0] & STRAT_MOVE || path[0] & AIR_EXTENDED_MOVE || is_faction_units(location, 1 - pieces[u].faction)
            || is_b29_bombed(piece)) {
            return
        }
        var saved_value = map_get(unit_ranges, location, [range])
        if (range > saved_value[0]) {
            saved_value[0] = range
        }
        saved_value.push(u)
        saved_value.push(range)
        map_set(unit_ranges, location, saved_value)
    })
    map_for_each(unit_ranges, (attacker_stack_hex, value) => for_each_hex_in_range(attacker_stack_hex, value[0], (h) => {
        if (new_battle_allowed && is_faction_units(h, 1 - G.active) && get_map_data(h).region !== "IChina"
            || set_has(G.offensive.battle_hexes, h) || set_has(G.offensive.landing_hexes, h)) {
            set_add(selected_hexes, h)
            var has_not_selected = false
            const distance = get_distance(attacker_stack_hex, h)
            for (var i = 2; i < value.length; i += 2) {
                if (value[i] >= distance) {
                    set_add(selected_units, value[i - 1])
                } else {
                    has_not_selected = true
                }
            }
            if (!has_not_selected) {
                value = [0]
            }
        }
    }))

}

function compute_air_commit_hexes() {
    var move_data = L.move_data
    var result = []
    if (is_b29_bombed(pieces[G.active_stack[0]])) {
        return result
    }
    var location = G.location[G.active_stack[0]]
    var parenthetical = pieces[G.active_stack[0]].parenthetical
    var range = parenthetical ? move_data.battle_range : move_data.extended_battle_range
    const path = map_get(G.offensive.paths, G.active_stack[0]).slice()
    if (path[0] & AIR_EXTENDED_MOVE || path[0] & STRAT_MOVE) {
        return result
    }
    for (var i = 0; i < G.active_stack.length; i++) {
        var u = G.active_stack[i]
        if ((map_get(G.offensive.paths, u)[0] & AIR_EXTENDED_MOVE)) {
            return []
        }
    }
    G.offensive.battle_hexes.forEach(h => {
        if (get_distance(h, location) <= range)
            set_add(result, h)
    })
    if (G.offensive.stage === ATTACK_STAGE) {
        G.offensive.landing_hexes.forEach(h => {
            if (get_distance(h, location) <= range)
                set_add(result, h)
        })
    }
    if (move_data.is_new_battle_allowed) {
        for (i = 0; i < G.supply_cache.length; i++) {
            if ((G.supply_cache[i] & JP_UNITS << (1 - G.active)) && get_distance(i, location) <= range
                && get_map_data(i).region !== "IChina") {
                set_add(result, i)
            }
        }
    }
    result = in_range_on_map(location, range, result, G.active)
    return result
}


function get_just_entered(loc) {
    var just_enetered = []
    map_for_each(G.offensive.paths, (u, path) => {
        var piece = pieces[u]
        var location = G.location[u]
        if (piece.faction === G.offensive.attacker && piece.class === "ground" && path[0] & GROUND_MOVE
            && location === loc) {
            set_add(just_enetered, path[path.length - 2])
        }
    })
    return just_enetered
}

function get_disengagement_units(units) {
    if (!(map_get(G.offensive.paths, units[0], [0])[0] & GROUND_MOVE) || G.offensive.stage !== ATTACK_STAGE) {
        return null
    }
    var hex = G.location[units[0]]
    var cf_sum = [0, 0]
    var dis_units = []
    var just_entered = get_just_entered(hex)
    var result = []
    for_each_unit_on_map((u, piece, location) => {
        if (piece.class === "ground" && location === hex) {
            cf_sum[piece.faction] += set_has(G.reduced, u) ? piece.rcf : piece.cf
            if (piece.faction !== G.offensive.attacker) {
                set_add(dis_units, u)
            }
            if (piece.faction !== G.offensive.attacker && get_disengagement_hexes(location, just_entered, dis_units).length) {
                set_add(result, u)
            }
        }
    })
    if (result.length > 0 && cf_sum[1 - G.offensive.attacker] > cf_sum[G.offensive.attacker]) {
        return result
    }
    return null
}

P.prepare_disengagement = {
    _begin() {
        var allowed_units = get_disengagement_units(L.L.active)
        if (!allowed_units) {
            end()
        }
    },
    inactive: "choose disengagement",
    prompt() {
        prompt(`Reaction player's ground units may disengage after this move.`)
        button("awaiting")
        button("continue")
    },
    awaiting() {
        this.prepare_state()
        goto("retro_disengagement")
    },
    continue() {
        this.prepare_state()
        end()
    },
    prepare_state() {
        push_undo()
        if (!G.offensive.disengagement) {
            G.offensive.disengagement = []
        }
        G.offensive.disengagement.push(G.undo.length - 1)
    }
}

P.retro_disengagement = {
    _begin() {
        L.next_d = -1
        this.next_disengagement()
        if (L.next_d >= G.offensive.disengagement.length) {
            end()
            G.offensive.disengagement = []
            return
        }
        G.persisted_undo = G.undo
        G.undo = []
        G.active = 1 - G.offensive.attacker
        L.move_log = []
    },
    next_disengagement() {
        L.allowed_units = []
        L.allowed_hexes = []
        var undo_stack = G.undo
        if (G.persisted_undo) {
            undo_stack = G.persisted_undo
        }
        while (++L.next_d < G.offensive.disengagement.length) {
            var allowed_units = []
            var allowed_hexes = []
            with_state_as_G(undo_stack[G.offensive.disengagement[L.next_d]], () => {
                allowed_units = get_disengagement_units(G.L.L.active)//L not updated after reset state. Should be G.L to check actual object
                if (allowed_units) {
                    allowed_hexes = compute_ground_disengagement(allowed_units[0])
                }
            })
            if (!allowed_units || !allowed_hexes.length) {
                continue
            }
            L.allowed_units = allowed_units
            L.allowed_hexes = allowed_hexes
            return
        }
    },
    inactive: "choose disengagement",
    prompt() {
        prompt(`Ground Disengagement: You may move disengaging units.`)
        if (L.conflicted || L.next_d >= G.offensive.disengagement.length) {
            button("done")
            return
        }
        L.allowed_hexes.forEach(action_hex)
        button("skip")
    },
    done() {
        if (L.conflicted) {
            var move_log = L.move_log
            this.reset_state()
            for (var i = 0; i < move_log.length - 1; i += 2) {
                var loc = G.location[move_log[i][0]]
                move_units(move_log[i], move_log[i + 1])
                remove_battle_hex_without_def(loc)
            }
            log("Offensive interrupted due to disengagement.")
        }
        G.active = G.offensive.attacker
        G.undo = []
        G.prepared_undo = G.persisted_undo
        G.persisted_undo = null
        prepare_redo()
        G.offensive.disengagement = []
        end()
        var active_stack = L.active

        if (L.P === "move_to") {
            if (!set_has(G.offensive.battle_hexes, G.location[active_stack[0]])) {
                active_stack.forEach(u => set_add(L.L.movable_units, u))
            }
            end()
            if (!set_has(G.offensive.battle_hexes, G.location[active_stack[0]])) {
                active_stack.forEach(u => set_delete(L.movable_units, u))
                G.active_stack = active_stack
                set_mt(GROUND_MOVE)
            } else {
                G.active_stack = []
            }
        }
    },
    skip() {
        push_undo()
        var units = format_details(L.allowed_units.length + " units", L.allowed_units.map(u => set_has(G.reduced, u) ? `(${unit_get_log_str(u)})` : unit_get_log_str(u)))
        log(`${units} did not disengage.`)
        this.next_disengagement()
    },
    reset_state() {
        G.persisted_undo.length = G.offensive.disengagement[L.next_d] + 1
        G.undo = G.persisted_undo
        pop_undo()
        L = G.L
        if (globalThis.RTT_FUZZER) {
            G.undo = []
        }
    },
    action_hex(hex) {
        push_undo()
        var path = map_get(L.allowed_hexes, hex)
        var moved = []
        for (var i = 2; i < path.length; i++) {
            set_add(moved, path[i])
        }
        var activated_before = []
        map_for_each(G.persisted_undo[[G.offensive.disengagement[L.next_d]]].offensive.paths, (u, v) => {
            if (pieces[u].faction === G.offensive.attacker) {
                set_add(activated_before, u)
            }
        })
        map_for_each(G.offensive.paths, (u, v) => {
            if (pieces[u].faction === G.offensive.attacker && !set_has(activated_before, u)) {
                var i = 2
                while (i < v.length) {
                    if (set_has(moved, v[i])) {
                        L.conflicted = 1
                    }
                    i++
                }
            }
        })
        L.move_log.push(L.allowed_units, path)
        var loc = G.location[L.allowed_units[0]]
        move_units(L.allowed_units, path)
        remove_battle_hex_without_def(loc)
        if (!L.conflicted) {
            this.next_disengagement()
        }
    },
    on_view() {
        if (R !== G.offensive.attacker && L.next_d < G.offensive.disengagement.length) {
            return with_state_as_G(G.persisted_undo[[G.offensive.disengagement[L.next_d]]], () => {
                create_view()
                var view = V
                if (L.move_log.length) {
                    view.location = object_copy(view.location)
                    map_for_each(L.move_log, (units, path) => {
                        units.forEach(u => view.location[u] = path[path.length - 1])
                    })
                }
                if (L.allowed_units) {
                    view.active_stack = L.allowed_units
                }

            })
        }
        return create_view()
    }
}

function remove_battle_hex_without_def(loc) {
    var defender = 1 - G.offensive.attacker
    var non_ground = JP_UNITS - JP_GROUND_UNITS
    if (set_has(G.offensive.battle_hexes, loc) && !(G.supply_cache[loc] & (non_ground << defender)) && !get_garrison(loc).length) {
        set_delete(G.offensive.battle_hexes, loc)
        map_filter(G.offensive.committed, (u, h) => h !== loc)
    }
    if (!(G.supply_cache[loc] & (non_ground << defender))) {
        capture_hex(loc, G.offensive.attacker)
    }
}

function get_disengagement_hexes(hex, just_entered, dis_units) {
    var result = []
    if (dis_units.find(u => pieces[u].garrison)) {
        return result
    }
    var nh_array = get_near_hexes(hex)
    for (var i = 0; i < nh_array.length; i++) {
        var nh = nh_array[i]
        var distance = get_ground_move_cost(hex, nh, G.active)
        if (nh > 0 && !set_has(just_entered, nh) && !is_faction_units(nh, G.offensive.attacker) && distance < 10 && !ground_move_denied(nh, dis_units) && !armor_unit_restricted(hex, nh, dis_units)) {
            set_add(result, nh)
        }
    }
    return result
}

function compute_ground_disengagement(unit) {
    let location = G.location[unit]
    var allowed_hexes = []
    var just_entered = get_just_entered(location)
    var dis_units = []
    for_each_unit_on_map((u, piece, loc) => {
        if (piece.class === "ground" && loc === location && piece.faction !== G.offensive.attacker) {
            set_add(dis_units, u)
        }
    })
    let nh_list = get_disengagement_hexes(location, just_entered, dis_units)
    for (let j = 0; j < nh_list.length; j++) {
        let nh = nh_list[j]
        if (nh <= 0) {
            continue
        }
        if (is_faction_units(nh, G.offensive.attacker) || set_has(just_entered, nh)) {
            continue
        }
        map_set(allowed_hexes, nh, [GROUND_DISENGAGEMENT | GROUND_MOVE, 0, location, nh])
    }
    return allowed_hexes
}


function commit_to_attack(unit, hex) {
    map_set(G.offensive.committed, unit, hex)
}

function check_amph_mod() {
    var faction = 1 - G.active
    G.offensive.battle_hexes.forEach(h => {
        if (G.supply_cache[h] & ((JP_GROUND_UNITS | JP_HQ_UNITS) << faction)) {
            set_add(G.offensive.amp_mod, h)
        }
    })
    G.offensive.landing_hexes.forEach(h => {
        if (G.supply_cache[h] & ((JP_GROUND_UNITS | JP_HQ_UNITS) << faction)) {
            set_add(G.offensive.amp_mod, h)
        }
    })
}

P.declare_battle_hexes = {
    _begin() {
        if (G.offensive.stage !== ATTACK_STAGE) {
            end()
            return
        }
        check_units()
        check_amph_mod()
        if (G.offensive.battle_hexes.length) {
            log(`Battles declared:`)
            G.offensive.battle_names
                .forEach(h => {
                    if (set_has(G.offensive.battle_hexes, h))
                        log(`>${String.fromCharCode(65 + G.offensive.battle_names.indexOf(h))} in ${hex_get_log_str(h)}.`)
                })
        }
        compute_possible_battle_hexes()
        if (L.possible_units.length <= 0 && G.offensive.battle_hexes.length <= 0) {
            log("No battle hexes declared.")
            end()
        } else if (L.possible_units.length <= 0) {
            end()
        }
    },
    inactive: "assign units to battle",
    prompt() {
        if (G.active_stack.length === 0) {
            offensive_prompt(`Assign ${units_str(L.possible_units)} to battle.`)
            L.possible_units.forEach(action_unit)
            button("skip")
        } else {
            offensive_prompt(`Select battle hex for P${G.active_stack[0]}.`)
            L.actual_hexes.forEach(action_hex)
        }
    },
    action_hex(hex) {
        push_undo()
        L.actual_hexes = []
        commit_to_attack(G.active_stack[0], hex)
        if (!set_has(G.offensive.battle_hexes, hex) && is_faction_units(hex, 1 - G.active)) {
            if (!set_has(G.offensive.battle_hexes, hex)) {
                log(`>${String.fromCharCode(65 + G.offensive.battle_hexes.length + 1)} in ${hex_get_log_str(hex)}.`)
            }
            create_battle_hex(hex)
            if (G.offensive.type === OC) {
                L.possible_hexes = G.offensive.battle_hexes.slice()
                L.possible_units = L.possible_units.filter(u =>
                    target_in_battle_range(pieces[u].parenthetical ? pieces[u].br : pieces[u].ebr, G.location[u], L.possible_hexes))
            }
        }
        log(`>${unit_get_log_str(G.active_stack[0])} assigned to ${hex_get_log_str(hex)}.`)
        G.active_stack = []
        if (L.possible_units.length <= 0) {
            end()
        }
    },
    unit(u) {
        push_undo()
        G.active_stack = [u]
        set_delete(L.possible_units, u)
        const location = G.location[G.active_stack[0]]
        var piece = pieces[G.active_stack[0]]
        var range = piece.parenthetical ? piece.br : piece.ebr
        L.actual_hexes = in_range_on_map(location, range, L.possible_hexes, G.active)
    },
    skip() {
        push_undo()
        if (G.offensive.battle_hexes.length <= 0) {
            log("No battle hexes declared.")
        }
        end()
    },
}

P.assign_escort = {
    _begin() {
        if (G.offensive.stage === POST_BATTLE_STAGE) {
            end()
            return
        }
        L.possible_units = []
        var cv_hexes = []
        G.offensive.active_units[G.active].forEach(u => {
            var piece = pieces[u]
            if (is_cv_unit(piece) && map_get(G.offensive.committed, u)) {
                set_add(cv_hexes, G.location[u])
            }
        })
        G.offensive.active_units[G.active].forEach(u => {
            var piece = pieces[u]
            var location = G.location[u]
            if (piece.class === "naval" && !piece.br && set_has(cv_hexes, location) && !map_has(G.offensive.committed, u)
                && !set_has(G.offensive.battle_hexes, location) && !set_has(G.offensive.landing_hexes, location)) {
                set_add(L.possible_units, u)
            }
        })
        if (L.possible_units.length <= 0) {
            end()
            return
        }
    },
    inactive: "assign escorts",
    prompt() {
        if (G.active_stack.length === 0) {
            offensive_prompt(`Assign escort ${units_str(L.possible_units)}.`)
            L.possible_units.forEach(action_unit)
        } else {
            offensive_prompt(`Assign escort P${G.active_stack[0]} to a battle.`)
            L.possible_units.forEach(u => {
                if (G.location[u] === G.location[G.active_stack[0]])
                    action_unit(u)
            })
            L.possible_hexes.forEach(action_hex)
        }
    },
    action_hex(hex) {
        G.active_stack.forEach(u => {
            commit_to_attack(u, hex)
        })
        log(`>${units_str(G.active_stack)} attack ${hex_get_log_str(hex)}.`)
        G.active_stack = []
        L.possible_hexes = []
        if (L.possible_units.length === 0) {
            end()
        }
    },
    unit(unit) {
        if (G.active_stack.length === 0) {
            push_undo()
            L.possible_hexes = []
            G.offensive.active_units[G.active].forEach(u => {
                var piece = pieces[u]
                var commited = map_get(G.offensive.committed, u)
                if (is_cv_unit(piece) && commited && G.location[unit] === G.location[u]) {
                    set_add(L.possible_hexes, commited)
                }
            })
        }
        G.active_stack.push(unit)
        set_delete(L.possible_units, unit)
    },
}

P.commit_offensive = script(`
    eval {
        if (get_hand(AP).includes(SKIP_BOMBING)) {
            cache_skip_bombing()
        }
    }
    if ( G.offensive.stage === ATTACK_STAGE && G.offensive.disengagement && G.offensive.disengagement.length ){
        call disengagement_confirm
    }
    call check_overstacking
    call declare_battle_hexes
    call assign_escort
    set L.verify_error trigger_event("before_commit_offensive")
    call commit_offensive_confirm
    `)

P.disengagement_confirm = {
    inactive: "choose disengagement",
    prompt() {
        prompt(`Reaction player's ground units may disengage after this move.`)
        button("awaiting")
    },
    awaiting() {
        goto("retro_disengagement")
    },
}

P.commit_offensive_confirm = {
    _begin() {
        if (G.async && (G.undo.length === 0 || G.undo.some(s => s.active !== G.active))) {
            this.confirm()
        }
    },
    inactive() {
        if (G.offensive.stage === ATTACK_STAGE) {
            return "confirm offensive"
        } else if (G.offensive.stage === REACTION_STAGE) {
            return "confirm reaction"
        } else if (G.offensive.stage === POST_BATTLE_MOVE) {
            return "confirm post battle move"
        } else {
            return "confirm action"
        }
    },
    prompt() {
        if (G.offensive.stage === REACTION_STAGE)
            offensive_prompt("Confirm reaction.")
        else if (G.offensive.stage === POST_BATTLE_STAGE)
            offensive_prompt("Confirm post battle move.")
        else
            offensive_prompt("Confirm offensive.")
        if (L.L.verify_error && !globalThis.RTT_FUZZER)
            V.prompt += " " + L.L.verify_error
        else
            button("confirm")
    },
    confirm() {
        end()
        resolve_into_turn_draw(JP)
        resolve_into_turn_draw(AP)
    },
}

P.end_action = {
    _begin() {
        G.active = G.offensive.attacker
    },
    inactive: "end action",
    prompt() {
        if (G.offensive.cancelled && G.offensive.cancelled.card) {
            prompt(`Offensives Segment: Cancelled by ${card_get_log_str(G.offensive.cancelled.card)}.`)
        } else {
            prompt(`Offensives Segment: Action done.`)
        }
        button("end_action")
    },
    end_action() {
        end()
    },
    done() {
        end()
    },
}

function roll_intelligence_dice() {
    const card = cards[G.offensive.active_cards[0]]
    const card_value = (G.offensive.type === EC && card.ec) ? card.ec : card.oc
    var modifier = 0
    if (G.offensive.zoi_intelligence_modifier) {
        modifier -= 2
    }
    var event_modifier = trigger_event("before_intelligence_roll")
    if (event_modifier) {
        modifier += event_modifier
    }
    let result = random(10)
    const success = result !== 9 && result + modifier <= card_value
    if (result === 9) {
        log(`${dice_get_log_str(result, 0, 1 - G.offensive.attacker)} (FAILED).`)
    } else {
        log(`${dice_get_log_str(result, modifier, 1 - G.offensive.attacker)} <= ${Math.min(card_value, 8)} (${success ? "SUCCESS" : "FAILED"}).`)
    }
    clear_undo()
    return success
}

P.special_reaction = {
    _begin() {
        G.active = 1 - G.offensive.attacker
        const hq_list = []
        for_each_unit_on_map((u, piece) => {
            if (piece.faction === G.active && piece.class === "hq") {
                hq_list.push(G.location[u], piece.cr)
            }
        })
        if (G.offensive.landing_hexes.some(h => get_map_data(h).named && is_space_controlled(h, G.active))) {
            check_supply()
        } else {
            end()
            return
        }
        L.possible_hexes = G.offensive.landing_hexes.filter(h => {
            if (!get_map_data(h).named || !has_zoi(h, G.active || !is_space_controlled(h, G.active))) {
                return false
            }
            for (var i = 1; i < hq_list.length; i += 2) {
                if ((G.active === AP && G.sid === SOUTH_PACIFIC_SCENARIO && get_map_data(h).region === "Hebrides")//hack for cpac in south pacific map
                    || in_range_on_map(hq_list[i - 1], hq_list[i], [h], G.active).length
                ) {
                    return true
                }
            }
            return false
        })
        if (L.possible_hexes.length <= 0) {
            end()
            return
        }
        if (G.async) {
            L.possible_hexes.slice().forEach(h => this.action_hex(h))
        }
    },
    inactive: "roll to special reaction",
    prompt() {
        offensive_prompt(`Special Reaction: You may attempt to create additional battle hexes in ${hexes_str(L.possible_hexes)}.`)
        button("skip")
        L.possible_hexes.forEach(action_hex)
    },
    skip() {
        push_undo()
        if (L.possible_hexes.length) {
            if (!G.offensive.react_log) {
                log("#GOffensive reaction")
                G.offensive.react_log = 1
            }
            log(`Special reaction roll skipped: ${hexes_str(L.possible_hexes)}`)
        }
        end()
    },
    action_hex(hex) {
        if (!G.offensive.react_log) {
            log("#GOffensive reaction")
            G.offensive.react_log = 1
        }
        log(`Special reaction in ${hex_get_log_str(hex)}:`)
        const success = roll_intelligence_dice()
        set_delete(L.possible_hexes, hex)
        if (success) {
            create_battle_hex(hex)
        }
        clear_undo()
        if (L.possible_hexes.length <= 0) {
            end()
        }
    },
}

P.cancel_offensive = {
    _begin() {
        if (G.offensive.offensive_card === CARRIER_RAID && G.offensive.type === EC) {
            end()
            return
        }
        L.cancel = 0
        for_each_card((c, card) => {
            if (card.type === CANCEL && card.could_play()) {
                L.cancel++
            }
        })
        if (!L.cancel || get_hand(G.active).length === 0) {
            end()
            return
        }
    },
    inactive: "react",
    prompt() {
        offensive_prompt(`You may cancel the offensive.`)
        if (L.reactions_card > 0) {
            offensive_prompt(`You played C${L.reactions_card} to cancel the offensive.`)
            button("done")
            return
        }
        var card_n = 0
        get_hand(G.active).forEach(c => {
            if (cards[c].type === CANCEL && cards[c].can_play()) {
                action_card(c)
                card_n++
            }
        })
        if (card_n === 0) {
            offensive_prompt(`You don't have any cards that can cancel the offensive.`)
        }
        button("skip")
    },
    skip() {
        push_undo()
        end()
    },
    card(c) {
        push_undo()
        log("#GOffensive cancelled")
        if (G.active === AP) {
            end()
            play_event(c)
            return
        }
        L.reactions_card = c
        G.offensive.active_cards.push(c)
        remove_card(c)
    },
    done() {
        var offensive_card = G.offensive.offensive_card
        var reaction_card = L.reactions_card
        var offensive = G.offensive
        var rollback = G.offensive.weather_rollback
        delete offensive.weather_rollback
        restore_state(rollback)
        discard_card(offensive_card)
        remove_card(reaction_card)
        clear_undo()
        G.offensive.offensive_card = reaction_card
        G.offensive.cancelled = {}
        G.offensive.cancelled.card = reaction_card
        G.offensive.cancelled.active_units = offensive.active_units
        G.active = JP
        log(`${card_get_log_str(offensive_card)} discarded.`)
        goto("play_default_event", {c: reaction_card})
    }
}

P.define_intelligence_condition = {
    _begin() {
        var no_reaction = G.offensive.battle_hexes.length <= 0 || G.offensive.offensive_card === CARRIER_RAID && G.offensive.type === EC
        if (no_reaction && G.async) {
            end()
            return
        }
        L.rolled = false
        L.card = false
        G.offensive.logistic = cards[G.offensive.offensive_card].ops
        if (!G.async) {
            return
        }
        var cancel = 0
        for_each_card((c, card) => {
            if ((card.type === INTELLIGENCE || card.type === COUNTER_OFFENSIVE) && card.could_play()) {
                cancel++
            }
        })
        if (!cancel || get_hand(G.active).length === 0) {
            return (G.offensive.type === EC && cards[G.offensive.offensive_card].intelligence) ? (this.skip()) : (this.roll())
        }
    },
    inactive: "react",
    prompt() {
        var msg = `You may attempt to change the offensive's intelligence condition.`
        var prepared_cards = []
        get_hand(G.active).forEach(c => {
            var card = cards[c]
            if ((card.type === INTELLIGENCE || card.type === COUNTER_OFFENSIVE && G.offensive.counter_offensive_card <= 0)
                && card.can_play())
                prepared_cards.push(c)
        })
        if (!G.offensive.battle_hexes.length) {
            offensive_prompt(`Review ${(G.offensive.attacker === AP ? "Allied" : "Japanese")} offensive. No change of intelligence condition possible.`)
            button("done")
            return
        }
        if (G.offensive.type === EC && cards[G.offensive.offensive_card].intelligence && !L.card && !L.rolled) {
            button("skip")
            if (prepared_cards.length === 0) {
                msg = `You have no reaction cards to change the offensive's intelligence condition.`
            }
        } else if ((G.offensive.type === OC || !cards[G.offensive.offensive_card].intelligence)
            && G.offensive.intelligence === SURPRISE && !L.rolled) {
            button("roll")
        }
        offensive_prompt(msg)
        if (G.offensive.offensive_card === CARRIER_RAID && G.offensive.type === EC) {
            return
        }
        var played_cards = array_count(G.offensive.active_cards, (c => cards[c].faction === G.active))
        if (!L.rolled && played_cards < 3) {
            prepared_cards.forEach(action_card)
        } else if (played_cards < 3 && get_hand(R).includes(JN_25_SPECIAL)) {
            action_card(JN_25_SPECIAL)
        }
        if (L.rolled || L.card) {
            button("done")
        }
    },
    done() {
        push_undo()
        end()
    },
    skip() {
        push_undo()
        if (!G.offensive.react_log) {
            log("#GOffensive reaction")
            G.offensive.react_log = 1
        }
        if (cards[G.offensive.offensive_card].intelligence)
            log("Intelligence condition stayed at surprise.")
        if (L.cancel) {
            L.cancel = false
        } else {
            end()
        }
    },
    card(c) {
        push_undo()
        if (!G.offensive.react_log) {
            log("#GOffensive reaction")
            G.offensive.react_log = 1
        }
        L.card = true
        if (cards[c].type === COUNTER_OFFENSIVE) {
            play_counter_offensive(c)
        } else {
            play_reaction(c)
        }
    },
    roll() {
        clear_undo()
        if (!G.offensive.react_log) {
            log("#GOffensive reaction")
            G.offensive.react_log = 1
        }
        log('Change intelligence condition:')
        var success = roll_intelligence_dice()
        if (success) {
            G.offensive.intelligence = INTERCEPT
            log(`#IIntelligence to ${get_named_intelligence(G.offensive.intelligence)}`)
        }
        L.rolled = 1
        if (success || !get_hand(G.active).includes(JN_25_SPECIAL)) {
            end()
        }
    }
}

P.attack_reaction_cards = {
    _begin() {
        L.logged = 0
        var react = 0
        for_each_card((c, card) => {
            if (card.type === REACTION && card.could_play()) {
                react++
            }
        })
        if (get_hand(G.active).length === 0 || !react || G.offensive.intelligence !== SURPRISE && !get_hand(G.active).find(c => cards[c].type === REACTION && cards[c].can_play())) {
            end()
            return
        }
    },
    inactive: "react",
    prompt() {
        var played_cards = array_count(G.offensive.active_cards, (c => cards[c].faction === G.active))
        var playable_cards = get_hand(G.active).filter(c => cards[c].type === REACTION && cards[c].can_play())
        if (playable_cards.length) {
            offensive_prompt(`You may play reaction cards (${played_cards}/3 per offensive).`)
        } else {
            offensive_prompt(`You have no playable reaction cards.`)
        }
        if (played_cards < 3) {
            playable_cards.forEach(action_card)
        }
        button("done")
    },
    done() {
        push_undo()
        end()
    },
    card(c) {
        push_undo()
        if (!G.offensive.react_log) {
            log("#GOffensive reaction")
            G.offensive.react_log = 1
        }
        if (!L.logged) {
            L.logged = 1
        }
        play_event(c)
    }
}

P.apply_attack_reaction = {
    _begin() {
        if (G.offensive.all_bh.length === 0 && G.offensive.stage !== BATTLE_STAGE) {
            end()
            return
        }
        var stage = G.offensive.stage === POST_BATTLE_STAGE ? AFTER_COMBAT : BEFORE_COMBAT
        L.allowed_cards = []
        G.offensive.active_cards
            .forEach(c => {
                if ((G.offensive.type === EC || c !== G.offensive.offensive_card)
                    && cards[c].faction === G.active
                    && (cards[c].stage === stage || G.offensive.all_bh.length === 0 && G.offensive.stage === BATTLE_STAGE && cards[c].stage))
                    set_add(L.allowed_cards, c)
            })
        if (L.allowed_cards.length <= 0) {
            end()
            return
        }
        this._resume()
    },
    _resume() {
        if (G.async) {
            while (L.allowed_cards.length) {
                this.card(L.allowed_cards[0])
                if (L.P !== "apply_attack_reaction") {
                    return
                }
            }
        }
        if (!L.allowed_cards.length) {
            this.done()
            return
        }
        G.active = 1 - G.offensive.attacker
    },
    inactive: "apply reaction cards",
    prompt() {
        offensive_prompt(`Apply reaction cards.`)
        L.allowed_cards.forEach(action_card)
        if (L.allowed_cards.length <= 0) {
            button("done")
        }
    },
    done() {
        end()
    },
    card(c) {
        push_undo()
        set_delete(L.allowed_cards, c)
        if (cards[c].before_battles) {
            cards[c].before_battles()
        }
        if (cards[c].after_battles) {
            cards[c].after_battles()
        }
    }
}

function sum_combat_factor(units, battle_hex = G.offensive.battle.battle_hex) {
    return units.map(u => {
        var piece = pieces[u]
        if (!unit_on_board(u) || !piece.br && battle_hex !== G.location[u]) {
            return 0
        }
        var cf = set_has(G.reduced, u) ? piece.rcf : piece.cf
        if (piece.class === "air" && get_distance(battle_hex, G.location[u]) > piece.br) {
            cf = Math.ceil(cf / 2)
        }
        return cf
    }).reduce((a, b) => a + b, 0)
}

function naval_battle_table(roll) {
    if (roll < 3) {
        return 1 / 4
    } else if (roll < 6) {
        return 1 / 2
    } else {
        return 1
    }
}

function ground_battle_table(roll) {
    if (roll < 3) {
        return 1 / 2
    } else if (roll < 7) {
        return 1
    } else if (roll < 9) {
        return 3 / 2
    } else {
        return 2
    }
}

function get_reduced_status(u, faction) {
    var on_process = map_get(G.offensive.battle.damaged[faction], u, 0)
    if (on_process === 0) {
        return set_has(G.reduced, u) + 0
    }
    return on_process
}

function fill_hit_able_units(faction) {
    var battle = G.offensive.battle
    var enemy_faction = 1 - faction
    L.pool = []
    var total_lf = 0
    var ground_bomb = !battle.ground_stage && battle.air_naval[enemy_faction].length === 0
    var units = ((battle.ground_stage || battle.air_naval[enemy_faction].length === 0)
        ? battle.ground[enemy_faction] : battle.air_naval[enemy_faction])
    units.forEach(u => {
        if (unit_on_board(u) && get_reduced_status(u, faction) <= 2) {
            var piece = pieces[u]
            map_set(L.pool, u, piece.lf)
        }
    })
    trigger_event("before_apply_hits", faction)
    if (ground_bomb && L.pool.length === 2 && get_reduced_status(L.pool[0], faction) > 0) {
        battle.hit_able_units[faction] = []
        return
    }
    var result = []
    var reduced = []
    var has_full_size = 0
    var critical = battle.critical[faction]
    var lower_lf_unit = [100]
    var hit_limit = battle.hits[faction]
    var distant_hits = battle.distant_hits[faction] - battle.distant_hits_list[faction].length > 0
    for (var i = 0; i < L.pool.length; i += 2) {
        var unit = L.pool[i]
        var piece = pieces[unit]
        var base_lf = L.pool[i + 1]
        var loss_factor = battle.ground_stage && set_has(battle.amph_ground, unit) ? Math.ceil(base_lf / 2) : base_lf
        var reduced_status = get_reduced_status(unit, faction)
        var could_be_damaged = (!piece.br || distant_hits || set_has(battle.distant_hits_list[faction], unit)
            || G.location[unit] === battle.battle_hex)
        if (!piece.garrison) {
            total_lf += loss_factor
        }
        if (reduced_status === 0) {
            total_lf += loss_factor
            has_full_size = 1
        }
        if (!could_be_damaged) {
            continue
        }
        if (loss_factor <= hit_limit && (critical || reduced_status === 0)) {
            map_set(result, unit, loss_factor)
        } else if (loss_factor <= hit_limit) {
            map_set(reduced, unit, loss_factor)
        } else if (critical && lower_lf_unit[0] === loss_factor) {
            lower_lf_unit.push(unit)
        } else if (critical && lower_lf_unit[0] > loss_factor) {
            lower_lf_unit = [loss_factor, unit]
        }
    }
    if (!result.length && reduced.length && !has_full_size) {
        result = reduced
    }
    if (ground_bomb && hit_limit >= total_lf) {
        battle.ground_dispersed = 1
    } else if (result.length <= 0 && critical && lower_lf_unit[0] >= 0 && !battle.damaged[faction].length) {
        for (var i = 1; i < lower_lf_unit.length; i++) {
            map_set(result, lower_lf_unit[i], hit_limit)
        }
        if (faction === G.offensive.attacker) {
            battle.at_crit_only = 1
        }
    }
    if (get_map_data(battle.battle_hex).city > CITY) {
        var garrisons = []
        map_for_each(result, u => {
            if (pieces[u].garrison) {
                garrisons.push(u)
            }
        })
        if (result.length > garrisons.length * 2) {
            garrisons.forEach(u => map_delete(result, u))
        }
    }

    battle.hit_able_units[faction] = result
    battle.total_lf[faction] = total_lf
}


function get_ground_roll_modifiers(faction) {
    var battle = G.offensive.battle
    var result = 0
    var manila_special = G.turn === 1 && (battle.battle_hex === MANILA || battle.battle_hex === SINGAPORE)
    if (faction === G.offensive.attacker && !manila_special) {
        var air = [false, false]
        var naval = [false, false]
        battle.air_naval[faction].concat(battle.air_naval[1 - faction]).forEach(u => {
            if (!unit_on_board(u)) {
                return
            }
            if (pieces[u].class === "naval" && G.location[u] === battle.battle_hex) {
                naval[pieces[u].faction] = true
            }
            if (pieces[u].br) {
                air[pieces[u].faction] = true
            }
        })
        if (air[faction] && !air[1 - faction]) {
            result += 2
            log(`>>+2 Attacker Air support.`)
        }
        if (naval[faction] && !naval[1 - faction]) {
            result += 2
            log(`>>+2 Attacker Naval support.`)
        }
    }
    if (faction === G.offensive.attacker) {
        var terrain = get_map_data(battle.battle_hex).terrain
        if (terrain === JUNGLE) {
            result -= 1
            log(`>>-1 Jungle.`)
        } else if (terrain === MIXED) {
            result -= 2
            log(`>>-2 Mixed terrain.`)
        }
        if (terrain === MOUNTAIN) {
            result -= 3
            log(`>>-3 Mountains.`)
        }
    }
    if (faction !== G.offensive.attacker && set_has(G.offensive.amp_mod, battle.battle_hex) && array_count(battle.amph_ground, u => unit_on_board(u) && set_has(battle.ground[G.offensive.attacker], u))) {
        result += 3
        log(`>>+3 Amphibious assault.`)
    }
    if (faction === AP && G.location[ARMOR_BRIGADE] === battle.battle_hex) {
        result += 1
        log(`>>+1 Armor brigade.`)
    }
    if (faction === JP && is_event_active(events.NEW_OPERATION_PLAN) && get_map_data(battle.battle_hex).island) {
        result += 1
        log(`>>+1 Defensive doctrine.`)
    }
    return result
}

function get_naval_roll_modifiers(faction) {
    var battle = G.offensive.battle
    var result = 0
    if (faction === AP && G.offensive.intelligence === AMBUSH) {
        result += 4
        log(`>>+4 Ambush.`)
    }
    if (faction === G.offensive.attacker && G.offensive.intelligence === SURPRISE) {
        result += 3
        log(`>>+3 Surprise attack.`)
    }
    var ap_air_superiority = faction === AP && battle.air_naval[AP].find(
        u => unit_on_board(u) && pieces[u].br && is_us_unit(pieces[u])
    )
    if (ap_air_superiority && G.turn >= 8) {
        result += 3
        log(`>>+3 Allied air superiority (1944-1945).`)
    } else if (ap_air_superiority && G.turn >= 5) {
        result += 1
        log(`>>+1 Allied air superiority (1943).`)
    }
    return result
}

function is_col_tsuji_applied(faction) {
    if (!(faction === JP && G.offensive.offensive_card === COL_TSUJI && G.offensive.type === EC
        && G.offensive.battle.ground_stage)) {
        return false
    }
    var map_data = get_map_data(G.offensive.battle.battle_hex)
    return map_data.terrain === JUNGLE || map_data.terrain === MIXED || map_data.region === "Malaya"
}

function prepare_attack(faction) {
    var battle = G.offensive.battle
    var pool = (battle.ground_stage ? battle.ground : battle.air_naval)[faction].filter(u => unit_on_board(u))
    battle.strength[faction] = sum_combat_factor(pool)
    battle.distant_hits[faction] = array_count(pool, u => unit_on_board(u) && pieces[u].br)
}

function get_battle_modifiers(faction) {
    var battle = G.offensive.battle
    battle.roll_modifiers = 0
    if (battle.ground_stage && is_col_tsuji_applied(faction)) {
        battle.roll_modifiers = 4
        log(`>>+4 Col. Tsuji.`)
    } else if (battle.ground_stage) {
        battle.roll_modifiers = get_ground_roll_modifiers(faction)
    } else {
        battle.roll_modifiers = get_naval_roll_modifiers(faction)
    }
    trigger_event("before_battle_roll", faction)
}

P.execute_attack = function () {
    var faction = L.active
    var enemy_faction = 1 - faction
    var battle = G.offensive.battle
    prepare_attack(faction)
    if (battle.strength[faction] <= 0 || (battle.ground[enemy_faction].length + battle.air_naval[enemy_faction].length) === 0
        || battle.ground_stage && battle.ground[enemy_faction].length === 0) {
        end()
        return
    }
    log(`>${side_get_log_str(faction)} fired (${battle.strength[faction]}).`)
    battle.roll[faction] = random(10)
    clear_undo()
    get_battle_modifiers(faction)
    let roll = battle.roll[faction]
    var modififed_roll = roll + battle.roll_modifiers
    var table = battle.ground_stage ? ground_battle_table : naval_battle_table
    battle.hits[faction] = Math.ceil(battle.strength[faction] * (table(modififed_roll)))
    if ((roll === 9 || battle.roll_modifiers + roll >= 9 && G.offensive.active_cards.includes(ROCHEFORT)) && !battle.ground_stage) {
        battle.critical[faction] = true
    }
    log(`${dice_get_log_str(roll, battle.roll_modifiers, faction)} (${table(modififed_roll)}) x ${battle.strength[faction]} = ${battle.hits[faction]}${battle.critical[faction] ? " (critical!)" : ""}.`)
    fill_hit_able_units(faction)
    end()
}

P.choose_battle = {
    _begin() {
        G.offensive.battle = {}
        G.active = G.offensive.attacker
        if (G.async) {
            this.select_first()
        }
    },
    select_first() {
        for (var i = 0; i < G.offensive.battle_names.length; i++) {
            if (set_has(G.offensive.battle_hexes, G.offensive.battle_names[i])) {
                this.action_hex(G.offensive.battle_names[i])
                return
            }
        }
    },
    inactive: "choose battle hex",
    prompt() {
        prompt(`Choose next battle to resolve: ${hexes_str(G.offensive.battle_hexes)}.`)
        G.offensive.battle_hexes.forEach(b => {
            action_hex(b)
        })
    },
    action_hex(hex) {
        set_delete(G.offensive.battle_hexes, hex)
        log(`%${G.offensive.attacker === JP ? "J" : "A"}Battle ${String.fromCharCode(65 + G.offensive.battle_names.indexOf(hex))} -- ${hex_get_log_str(hex)}`)
        G.offensive.battle = {
            battle_hex: hex,
        }
        end()
    },
}

P.assign_hits = script(`
      if (G.offensive.battle.ground_dispersed) {
        call ground_bombardment
      }
      if (G.offensive.battle.at_crit_only && G.offensive.battle.hit_able_units[G.offensive.attacker].length > 2) {
        call assign_crit
      }
      call apply_hits
      if (G.offensive.battle.jp_cv_damaged){
        call jp_cv_reassign
      }
      `)

function battle_prompt(msg) {
    if (G.offensive.battle.ground_stage)
        V.prompt = "Ground combat in H" + G.offensive.battle.battle_hex + ": " + msg
    else
        V.prompt = "Air-naval combat in H" + G.offensive.battle.battle_hex + ": " + msg
}

P.apply_hits = {
    _begin() {
        var battle = G.offensive.battle
        if (battle.hit_able_units[0].length && !battle.hit_able_units[1].length) {
            G.active = 0
        } else if (battle.hit_able_units[1].length && !battle.hit_able_units[0].length) {
            G.active = 1
        } else if (battle.hit_able_units[0].length && battle.hit_able_units[1].length) {
            G.active = [0, 1]
        } else {
            end()
            return
        }
        L.dmg_list = [[], []]
        L.done = [!battle.hit_able_units[0].length, !battle.hit_able_units[1].length]
        if (G.async) {
            this.try_to_assign(JP)
            this.try_to_assign(AP)
        }
    },
    try_to_assign(faction) {
        if (!G.offensive.battle.hit_able_units[faction].length) {
            return
        }
        R = faction
        var hits = G.offensive.battle.hits[R]
        var battle = G.offensive.battle

        function prepare_hit_data(faction) {
            var battle = G.offensive.battle
            var total_hits = 0
            var unit_list = []
            var full_sized = false
            map_for_each(battle.hit_able_units[faction], (u, hits) => {
                total_hits += hits
                set_add(unit_list, u)
                if (!set_has(G.reduced, u)) {
                    full_sized = true
                }
            })
            var could_flip_all = battle.hits[R] >= total_hits && (!battle.critical[faction] || !full_sized) &&
                array_count(unit_list, u => G.location[u] !== G.offensive.battle.battle_hex && pieces[u].br) <= battle.distant_hits[faction]
            return {total_hits, unit_list, could_flip_all, full_sized}
        }

        var hit_data = prepare_hit_data(R)
        var could_eliminate_all = hits >= G.offensive.battle.total_lf[R] &&
            array_count(G.offensive.battle.air_naval[1 - R], u => G.location[u] !== G.offensive.battle.battle_hex && pieces[u].br) <= battle.distant_hits[R]
        while (battle.hit_able_units[R].length && (could_eliminate_all)) {
            this.unit(battle.hit_able_units[R][0])
        }
        while (battle.hit_able_units[R].length && hit_data.could_flip_all && (!hit_data.full_sized || !set_has(G.reduced, battle.hit_able_units[R][0]))
        && set_has(hit_data.unit_list, battle.hit_able_units[R][0])) {
            var u = battle.hit_able_units[R][0]
            this.unit(u)
            set_delete(hit_data.unit_list, u)
        }
        if (hit_data.could_flip_all && hit_data.full_sized) {
            hit_data = prepare_hit_data(R)
            while (battle.hit_able_units[R].length && hit_data.could_flip_all && set_has(hit_data.unit_list, battle.hit_able_units[R][0])) {
                this.unit(battle.hit_able_units[R][0])
            }
        }
        while (battle.hit_able_units[R].length && battle.hit_able_units[R].length === 2) {
            this.unit(battle.hit_able_units[R][0])
        }
        if (!battle.hit_able_units[R].length) {
            this.done()
        }
    },
    inactive: "apply hits",
    prompt() {
        battle_prompt(`Assign ${Math.max(G.offensive.battle.hits[R], 0)} hits.`)
        map_for_each(G.offensive.battle.hit_able_units[R], action_unit)
        button("undo", L.dmg_list[R].length)
        if (!G.offensive.battle.hit_able_units[R].length) {
            button("done")
        }
    },
    undo() {
        var battle = G.offensive.battle
        var lf = L.dmg_list[R].pop()
        var unit = L.dmg_list[R].pop()
        var status = map_get(G.offensive.battle.damaged[R], unit, -1)
        if (status >= 4) {
            map_set(G.offensive.battle.damaged[R], unit, 2)
        } else {
            map_delete(G.offensive.battle.damaged[R], unit)
            set_delete(battle.distant_hits_list[R], unit)
        }
        battle.hits[R] += lf
        fill_hit_able_units(R)
    },
    unit(unit) {
        var piece = pieces[unit]
        var battle = G.offensive.battle
        var status = map_get(battle.damaged[R], unit, -1)
        if (status < 0) {
            status = set_has(G.reduced, unit) ? 1 : 0
        }
        status += 2
        map_set(battle.damaged[R], unit, status)
        var lf = map_get(G.offensive.battle.hit_able_units[R], unit)
        battle.hits[R] -= lf
        L.dmg_list[R].push(unit)
        L.dmg_list[R].push(lf)
        if (G.location[unit] !== battle.battle_hex && piece.br) {
            set_add(battle.distant_hits_list[R], unit)
        }
        fill_hit_able_units(R)
    },
    done() {
        L.done[R] = true
        if (!L.done[1 - R]) {
            G.active = 1 - R
        } else {
            apply_loss()
            end()
        }
    }
}

P.jp_cv_reassign = {
    _begin() {
        L.logged = 0
        L.allowed_hexes = []
        G.offensive.battle.jp_cv_damaged = 0
        L.to_repair = []
        map_for_each(G.offensive.battle.damaged[1 - JP], (u, d) => {
            if (is_cv_unit(pieces[u])) {
                map_set(L.to_repair, u, d)
            }
        })
        L.to_damage = G.offensive.battle.air_naval[JP].filter(u => is_cv_unit(pieces[u]) && unit_on_board(u))
        if (L.to_repair.length === 0 || L.to_damage.length === 0 || G.offensive.battle.critical[AP] ||
            L.to_damage.length === 1 && L.to_repair.length === 2 && L.to_repair[0] === L.to_damage[0]) {
            end()
            return
        } else {
            G.active = JP
        }
    },
    inactive: "use range advantage",
    prompt() {
        prompt(`Range Advantage: You may transfer one carrier step.`)
        L.to_damage.forEach(u => {
            if (L.to_repair.length > 2 || !map_has(L.to_repair, u))
                action_unit(u)
        })
        if (!L.to_damage.length) {
            for (var i = 0; i < L.to_repair.length; i += 2) {
                action_unit(L.to_repair[i])
            }
            if (L.to_repair.length === 0) {
                button("done")
            }
        } else {
            button("skip")
        }
    },
    unit(u) {
        push_undo()
        if (!L.logged) {
            L.logged = 1
            log("Japanese naval aircraft range advantage:")
        }
        if (set_has(L.to_damage, u)) {
            damage_unit(u)
            map_delete(L.to_repair, u)
            L.to_damage = []
            return
        }
        L.to_repair = []
        if (unit_on_board(u)) {
            set_delete(G.reduced, u)
            log(`>${unit_get_log_str(u)} to full strength.`)
        } else {
            var location = G.offensive.battle.battle_hex
            var path = map_get(G.offensive.paths, u)
            if (path) {
                location = path[path.length - 1]
            }
            set_location(u, location)
            set_add(G.reduced, u)
            G.active_stack = []
        }
    },
    done() {
        push_undo()
        end()
    },
    skip() {
        push_undo()
        end()
    },
}

function get_ground_bomb_units() {
    var no_gar = L.allowed_units.filter(u => !pieces[u].garrison)
    if (no_gar.length) {
        return no_gar
    } else {
        return L.allowed_units
    }
}

P.ground_bombardment = {
    _begin() {
        G.active = (1 - G.offensive.attacker)
        var battle = G.offensive.battle
        battle.hit_able_units = [[], []]
        var faction = battle.air_naval[G.offensive.attacker].length ? (1 - G.offensive.attacker) : G.offensive.attacker
        L.allowed_units = battle.ground[faction].filter(u => unit_on_board(u))
        L.garrison_present = array_count(L.allowed_units, u => pieces[u].garrison)
        if (L.allowed_units.length === 1 || array_count(L.allowed_units, u => pieces[u].garrison)) {
            G.active = G.offensive.attacker
        }
        if (L.allowed_units.length === 1 && set_has(G.reduced, L.allowed_units[0])) {
            end()
            return
        }
        while (G.async && (L.garrison_present || L.allowed_units.length === 1) && get_ground_bomb_units().length > 0) {
            var unit = get_ground_bomb_units()[0]
            this.unit(unit)
        }
        if (!L.allowed_units.length) {
            this.done()
        }
    },
    inactive: "assign hits (the Reaction player chooses which reduced unit will be the last ground step)",
    prompt() {
        get_ground_bomb_units().forEach(action_unit)
        prompt(`Apply air and naval hits to ground units. The last ground step cannot be eliminated.`)
        if (!L.allowed_units.length) {
            button("done")
        }
    },
    unit(unit) {
        push_undo()
        damage_unit(unit)
        if (!unit_on_board(unit)) {
            set_delete(L.allowed_units, unit)
            L.garrison_present = array_count(L.allowed_units, u => pieces[u].garrison)
        }
        if (L.allowed_units.length === 1 && set_has(G.reduced, L.allowed_units[0])) {
            L.allowed_units = []
        }
    },
    done() {
        push_undo()
        end()
    }
}

P.assign_crit = {
    _begin() {
        G.active = (1 - G.offensive.attacker)
    },
    inactive: "choose unit reduced by critical hit (in case of ties, Reaction players choice)",
    prompt() {
        var list = G.offensive.battle.hit_able_units[G.offensive.attacker]
        prompt(`Apply critical hit.`)
        map_for_each(list, action_unit)
        if (list.length === 0) {
            button("done")
        }
    },
    unit(unit) {
        push_undo()
        log(`${side_get_log_str(G.active)} assigned critical hit:`)
        damage_unit(unit)
        G.offensive.battle.hit_able_units[G.offensive.attacker] = []
    },
    done() {
        push_undo()
        end()
    }
}

function apply_loss() {
    var battle = G.offensive.battle
    var dmg_map = []
    map_for_each(L.dmg_list[0], (u, l) => map_set(dmg_map, u, l))
    map_for_each(L.dmg_list[1], (u, l) => map_set(dmg_map, u, l))
    var d = []
    if (L.dmg_list[0].length) {
        d = battle.damaged[0]
    }
    if (L.dmg_list[1].length) {
        d = d.concat(battle.damaged[1])
    }
    if (d.length) {
        log(`Losses:`)
    }
    for (var i = 1; i < d.length; i += 2) {
        var unit = d[i - 1]
        var step = (d[i] === 4) ? 2 : 1
        if (d[i] > 2) {
            eliminate(unit, true)
        } else {
            reduce_unit(unit, true)
        }
        var dmg = map_get(dmg_map, unit, 0)
        log(`>${unit_get_log_str(unit)} ${d[i] > 2 ? "eliminated" : "reduced"} (${step}${dmg ? " x " + dmg : " step"}).`)
        var piece = pieces[unit]
        if (piece.faction === JP && is_cv_unit(piece)) {
            battle.jp_cv_damaged = 1
        }
    }
    check_us_casualties()
    if (battle.damaged[0].length && battle.damaged[1].length) {
        clear_undo()
    }
}

P.apply_naval_winner = function () {
    var battle = G.offensive.battle
    var battle_takes_place = battle.air_naval[JP].length && (battle.air_naval[AP].length || battle.ground[AP].length)
        || battle.air_naval[AP].length && (battle.air_naval[JP].length || battle.ground[JP].length)
    if (!battle_takes_place) {
        end()
        return
    }
    var attacker_units = battle.air_naval[G.offensive.attacker].filter(u => unit_on_board(u))
    var defender_units = battle.air_naval[1 - G.offensive.attacker].filter(u => unit_on_board(u))
    G.offensive.battle = object_copy(battle)
    var l = G.log
    G.log = []
    prepare_attack(AP)
    get_battle_modifiers(AP)
    prepare_attack(JP)
    get_battle_modifiers(JP)
    var attacker_power = G.offensive.battle.strength[G.offensive.attacker]
    var defender_power = G.offensive.battle.strength[1 - G.offensive.attacker]
    G.offensive.battle = battle
    G.log = l
    var air_cover = attacker_units.find(u => pieces[u].br) || !defender_units.find(u => pieces[u].br)
    var attacker_win = attacker_power > defender_power && air_cover || defender_power === 0
    if (battle.amph_ground.length) {
        log(`${attacker_win ? "Attacker" : "Defender"} won battle (${attacker_power} - ${defender_power}) ${!air_cover ? "no attacker CV or air" : ""}.`)
    }
    if (!attacker_win) {
        var units = []
        battle.amph_ground.forEach(u => {
            if (set_has(battle.ground[G.offensive.attacker], u)) {
                set_delete(battle.ground[G.offensive.attacker], u)
                set_add(units, u)
            }
            set_add(G.offensive.ground_pbm, u)
        })
        if (units.length) {
            log(`${units_str(units)} could not participate in ground combat.`)
        }
    }
    end()
}

P.broken_aa = {
    _begin() {
        var battle = G.offensive.battle
        L.allowed_units = battle.amph_ground.filter(u => unit_on_board(u))
        var attacker_navy = []
        var defender_navy = []
        for_each_unit_on_map((u, piece, location) => {
            if (location !== battle.battle_hex || piece.class !== "naval") {
                return
            }
            if (piece.faction === G.offensive.attacker) {
                set_add(attacker_navy, u)
            } else {
                set_add(defender_navy, u)
            }
        })
        if (defender_navy.length <= 0 || attacker_navy.length > 0 || L.allowed_units.length === 0) {
            end()
            return
        }
        L.allowed_units.forEach(u => {
            set_delete(battle.ground[G.offensive.attacker], u)
            set_add(G.offensive.ground_pbm, u)
        })
        log(">Amphibious assault failed due to lack of naval escort.")
        if (G.async) {
            L.allowed_units.slice().forEach(u => this.unit(u))
            this.done()
        }
    },
    inactive: "amphibiously assaulting units are turned back",
    prompt() {
        L.allowed_units.forEach(action_unit)
        prompt(`Amphibiously assaulting units turned back: Apply step losses.`)
        if (!L.allowed_units.length) {
            button("done")
        }
    },
    unit(unit) {
        damage_unit(unit)
        set_delete(L.allowed_units, unit)
    },
    done() {
        push_undo()
        end()
    }
}

P.broken_organic = {
    _begin() {
        L.allowed_units = []
        for (var i = 0; i < G.offensive.organic.length; i += 2) {
            var nav = G.offensive.organic[i]
            var gr = G.offensive.organic[i + 1]
            if (!unit_on_board(nav)) {
                set_add(L.allowed_units, gr)
            }
        }
        if (L.allowed_units.length === 0 || G.offensive.attacker === AP) {
            end()
            return
        }
        log(`Losses due to lost organic transport unit:`)
    },
    inactive: "organic transport units eliminated",
    prompt() {
        L.allowed_units.forEach(action_unit)
        prompt(`Organic naval transport eliminated: `)
        if (!L.allowed_units.length) {
            V.prompt += "Done."
            button("done")
        } else {
            V.prompt += `Eliminate transported ${units_str(L.allowed_units)}.`
        }
    },
    unit(unit) {
        push_undo()
        eliminate(unit)
        set_delete(L.allowed_units, unit)
    },
    done() {
        push_undo()
        end()
    }
}

function get_hits_count(d) {
    var result = 0
    for (var i = 0; i < d.length; i += 2) {
        if (d[i + 1] >= 4) {
            result += 2
        } else {
            result++
        }
    }
    return result
}

P.apply_ground_winner = function () {
    var battle = G.offensive.battle
    battle.amph_ground.forEach(u => map_get(G.offensive.paths, u, [0])[0] -= AMPH_MOVE)
    if (battle.ground[G.offensive.attacker].length === 0) {
        reset_garrison()
        end()
        return
    }
    var attacker_win = get_hits_count(battle.damaged[G.offensive.attacker]) > get_hits_count(battle.damaged[1 - G.offensive.attacker]) ||
        !battle.ground[1 - G.offensive.attacker].find(unit_on_board)
    if (!battle.ground[G.offensive.attacker].find(unit_on_board)) {
        attacker_win = 0
    }
    log(`${attacker_win ? "Attacker" : "Defender"} won ground battle.`)
    battle.winner = (attacker_win == G.offensive.attacker) + 0
    if (attacker_win) {
        capture_hex(battle.battle_hex, G.offensive.attacker)
    }
    if (get_map_data(G.offensive.battle.battle_hex).city > CITY) {
        reset_garrison()
    }
    battle.ground[attacker_win ? (1 - G.offensive.attacker) : G.offensive.attacker].forEach(u => {
        if (!unit_on_board(u)) {
            return

        }
        if (set_has(G.offensive.battle.amph_ground, u)) {
            set_add(G.offensive.ground_pbm, u)
        } else {
            set_add(G.offensive.retreat, u)
        }
    })
    end()
}

function check_us_casualties() {
    var battle = G.offensive.battle
    if (G.offensive.attacker === JP || !battle.ground_stage) {
        return
    }
    var survived_attacker_ground = battle.ground[AP].find(u => G.location[u] <= LAST_BOARD_HEX)
    var div_corp_size_unit = !survived_attacker_ground && battle.ground[AP].find(u => {
        var piece = pieces[u]
        return piece.faction === AP && piece.class === "ground" && (piece.service === "army" || piece.service === "navy") && piece.size > 1 && !piece.notreplaceable
    })
    if (!survived_attacker_ground && div_corp_size_unit) {
        if (G.sid === SOUTH_PACIFIC_SCENARIO && is_event_active(events.US_CASUALTIES) && Array.isArray(G.events[events.US_CASUALTIES.id])) {
            G.events[events.US_CASUALTIES.id].push(G.turn)
            change_political_will(events.US_CASUALTIES.pw, events.US_CASUALTIES.cause)
        } else {
            track_event(events.US_CASUALTIES)
        }
    }
}

function prepare_battle() {
    var hex = G.offensive.battle.battle_hex
    G.offensive.battle = {
        battle_hex: hex,
        ground_stage: false,
        air_naval: [[], []],
        ground: [[], []],
        amph_ground: [],
        strength: [0, 0],
        hits: [0, 0],
        roll: [-1, -1],
        hit_able_units: [[], []],
        distant_hits: [0, 0],
        distant_hits_list: [[], []],
        critical: [false, false],
        damaged: [[], []],
        total_lf: [],
    }
    var battle = G.offensive.battle
    var attacker = G.offensive.attacker
    for_each_unit_on_map((u, piece) => {
        var location = G.location[u]
        if (location === hex && (piece.class === "air" || piece.class === "naval")) {
            set_add(battle.air_naval[piece.faction], u)
        } else if (location === hex && piece.class === "ground") {
            set_add(battle.ground[piece.faction], u)
            if (attacker === piece.faction && map_get(G.offensive.paths, u, [0, 0, 0])[0] & AMPH_MOVE) {
                set_add(battle.amph_ground, u)
            }
        }
    })
    map_for_each(G.offensive.committed, (u, h) => {
        const piece = pieces[u]
        if (unit_on_board(u) && h === hex) {
            set_add(battle.air_naval[piece.faction], u)
        } else {
            set_delete(battle.air_naval[piece.faction], u)
            set_delete(battle.ground[piece.faction], u)
        }
    })
    get_garrison(hex).forEach(u => {
        G.location[u] = hex
        set_add(G.reduced, u)
        set_add(battle.ground[JP], u)
    })
    log(`Attacker: ${log_in_battle_units(attacker)}.`)
    log(`Defender: ${log_in_battle_units(1 - attacker)}.`)
    if (battle.air_naval[JP].length && (battle.air_naval[AP].length || battle.ground[AP].length)
        || battle.air_naval[AP].length && (battle.air_naval[JP].length || battle.ground[JP].length)) {
        log(`Air-naval combat:`)
    }
}

function log_in_battle_units(faction) {
    var att = [...G.offensive.battle.air_naval[faction], ...G.offensive.battle.ground[faction]]
    if (!att.length) {
        return "no units"
    }
    return format_details(att.length + " units", att.map(u => set_has(G.reduced, u) ? `(${unit_get_log_str(u)})` : unit_get_log_str(u)))
}

function get_garrison(hex) {
    if (is_space_controlled(hex, JP) && get_map_data(hex).city === JAPANESE_CITY && !set_has(G.garr_elim, hex)) {
        return [JP_GARRISON_JP]
    } else if (is_space_controlled(hex, JP) && get_map_data(hex).city === CHINESE_CITY) {
        var count = get_garrison_count()
        var result = []
        for (var i = 0; i < count; i++) {
            set_add(result, JP_GARRISON_CN[i])
        }
        return result
    }
    return []
}

P.prepare_battle = function () {
    prepare_battle()
    end()
}

function prepare_ground_battle() {
    var battle = G.offensive.battle
    G.offensive.battle = {
        battle_hex: battle.battle_hex,
        ground_stage: true,
        air_naval: battle.air_naval,
        ground: battle.ground,
        amph_ground: battle.amph_ground,
        strength: [0, 0],
        hits: [0, 0],
        roll: [-1, -1],
        hit_able_units: [[], []],
        distant_hits: [0, 0],
        distant_hits_list: [[], []],
        critical: [false, false],
        damaged: [[], []],
        winner: 1 - G.offensive.attacker,
        total_lf: [0, 0],
    }
    battle = G.offensive.battle
    if (battle.ground[G.offensive.attacker].find(u => unit_on_board(u)) && battle.ground[1 - G.offensive.attacker].find(u => unit_on_board(u))) {
        log(`Ground combat:`)
    }

}

P.prepare_ground_battle = function () {
    prepare_ground_battle()
    end()
}

function reset_garrison() {
    set_delete(G.reduced, JP_GARRISON_JP)
    G.location[JP_GARRISON_JP] = NON_PLACED_BOX
    JP_GARRISON_CN.forEach(u => {
        set_delete(G.reduced, u)
        G.location[u] = NON_PLACED_BOX
    })
}

P.retreat = {
    _begin() {
        G.active = G.offensive.attacker
        L.unit_to_retreat = G.offensive.retreat.slice()
        L.hex_to_retreat = []
        if (!L.unit_to_retreat.length) {
            end()
            return
        }
    },
    inactive: "perform retreats",
    prompt() {
        if (G.active_stack.length) {
            offensive_prompt(`Retreat: Move P${G.active_stack[0]}.`)
            L.hex_to_retreat.forEach(action_hex)
            if (!L.hex_to_retreat.length) {
                button("eliminate")
            }
        } else if (L.unit_to_retreat.length) {
            offensive_prompt(`Retreat: Move ${units_str(L.unit_to_retreat)}.`)
            L.unit_to_retreat.forEach(action_unit)
        } else {
            offensive_prompt(`Retreat: Done.`)
            button("done")
        }
    },
    eliminate() {
        push_undo()
        log(`No retreat possible.`)
        eliminate(G.active_stack[0])
        G.active_stack = []
    },
    action_hex(hex) {
        if (ground_move_denied(hex) || armor_unit_restricted(G.location[G.active_stack[0]], hex)) {
            log(`${pieces[G.active_stack[0]]} retreat to restricted area.`)
            eliminate(G.active_stack[0])
        } else {
            set_location(G.active_stack[0], hex, true)
            log(`${unit_get_log_str(G.active_stack[0])} retreat to ${hex_get_log_str(hex)}.`)
            capture_hex(hex, pieces[G.active_stack[0]].faction)
            if (set_has(G.offensive.battle_hexes, hex)) {
                map_set(G.offensive.committed, G.active_stack[0], G.offensive.battle.battle_hex)
            }
        }
        G.active_stack = []
    },
    unit(u) {
        push_undo()
        G.active_stack = [u]
        set_delete(L.unit_to_retreat, u)
        select_retreat_hex()
    },
    done() {
        push_undo()
        end()
    }
}

function select_retreat_hex() {
    check_units()
    L.hex_to_retreat = []
    var u = G.active_stack[0]
    var location = G.location[u]
    if (pieces[u].faction === G.offensive.attacker) {
        var path = map_get(G.offensive.paths, u)
        L.hex_to_retreat = [path[path.length - 2]]
        if (is_faction_units(L.hex_to_retreat, 1 - G.offensive.attacker) || armor_unit_restricted(location, L.hex_to_retreat, G.active_stack)) {
            L.hex_to_retreat = []
        }
        return
    }
    var just_entered = []
    map_for_each(G.offensive.paths, (au, path) => {
        var piece = pieces[au]
        if (piece.faction === G.offensive.attacker && piece.class === "ground" && G.location[au] === location
            && path[0] & GROUND_MOVE) {
            set_add(just_entered, path[path.length - 2])
        }
    })
    var able = []
    var nh = get_near_hexes(location)
    for (var i = 0; i < nh.length; i++) {
        var h = nh[i]
        if (h < 0 || h > LAST_BOARD_HEX || set_has(just_entered, h) || is_overstack(h, G.active_stack[0])
            || is_faction_units(h, G.offensive.attacker) || get_ground_move_cost(location, h, JP) >= 100
            || ground_move_denied(h) || armor_unit_restricted(location, h)) {
            continue
        } else {
            set_add(able, h)
        }
    }
    L.hex_to_retreat = able.filter(h => MAP_DATA[h].named && is_space_controlled(h, 1 - G.offensive.attacker))
    if (L.hex_to_retreat.length === 0) {
        L.hex_to_retreat = able
    }
}

function get_emergency_retreat_hexes(unit) {
    var piece = pieces[unit]
    var range = piece.class === "air" ? piece.ebr : 10
    var result = []
    for_each_hex_in_range(G.location[unit], range, h => {
        if (is_space_controlled(h, piece.faction) && (get_map_data(h).port && piece.class === "naval"
            || get_map_data(h).airfield && piece.class === "air" && h !== AIR_FERRY)) {
            set_add(result, h)
        }
    })
    result = in_range_on_map(G.location[unit], range, result, piece.faction)
    return result
}

P.emergency_move = {
    _begin() {
        var hq_disp = 0
        L.hex_to_retreat = []
        L.unit_to_retreat = L.unit_to_retreat ? L.unit_to_retreat : []
        for_each_unit_on_map((u, piece, location) => {
            if (piece.faction !== G.active
                || is_space_controlled(location, G.active) && (piece.class === "air" && get_map_data(location).airfield || get_map_data(location).port)
                || piece.class === "ground") {
                return
            }
            if (piece.class === "hq") {
                this.do_log()
                eliminate(u)
                hq_disp++
            } else {
                set_add(L.unit_to_retreat, u)
            }
        })
        if (G.sid === SOUTH_PACIFIC_SCENARIO && check_sudden_death()) {
            return
        }

        if (!L.unit_to_retreat.length) {
            goto("check_overstacking")
        } else {
            L.logged = 0
        }
    },
    inactive: "execute emergency move",
    prompt() {
        if (G.active_stack.length) {
            var u = G.active_stack[0]
            if (pieces[u].class === "air")
                prompt(`Emergency Air Move: Move P${u} to a friendly airfield.`)
            else
                prompt(`Emergency Naval Move: Move P${u} to a friendly port.`)
            L.hex_to_retreat.forEach(action_hex)
            if (!L.hex_to_retreat.length) {
                button("eliminate")
            } else if (set_has(L.hex_to_retreat, G.location[G.active_stack[0]])) {
                button("no_move")
            }
        } else if (L.unit_to_retreat.length) {
            prompt(`Emergency Movement: ${units_str(L.unit_to_retreat)} must make an emergency move.`)
            L.unit_to_retreat.forEach(action_unit)
            if (!L.unit_to_retreat.find(u => !is_space_controlled(G.location[u], pieces[u].faction))) {
                button("done")
            }
        } else {
            prompt(`Emergency Movement: Done.`)
            button("done")
        }
    },
    do_log() {
        if (!L.logged) {
            log("Emergency move:")
            L.logged = 1
        }
    },
    eliminate() {
        push_undo()
        this.do_log()
        eliminate(G.active_stack[0])
        G.active_stack = []
    },
    unit(u) {
        push_undo()
        G.active_stack = [u]
        set_delete(L.unit_to_retreat, u)
        L.hex_to_retreat = get_emergency_retreat_hexes(u)
    },
    action_hex(hex) {
        push_undo()
        this.do_log()
        set_location(G.active_stack[0], hex)
        G.active_stack = []
    },
    no_move() {
        push_undo()
        G.active_stack = []
    },
    done() {
        push_undo()
        goto("check_overstacking")
    }
}

function capture_landing_hexes() {
    var cap = []
    G.offensive.active_units[G.offensive.attacker].forEach(u => {
        var piece = pieces[u]
        var location = G.location[u]
        if (location < LAST_BOARD_HEX &&
            piece.class === "ground" && !set_has(G.offensive.all_bh, location) && is_controllable_hex(location) &&
            !is_space_controlled(location, G.offensive.attacker)) {
            set_add(cap, location)
        }
    })
    if (cap.length) {
        log(`Uncontested landings captured: ${format_details(cap.length + " hexes", format_hexes(cap))}.`)
        cap.forEach(h => capture_hex(h, G.offensive.attacker, true))
    }
    map_for_each(G.offensive.paths, (u, path) => {
        if (!set_has(G.offensive.all_bh, G.location[u]) && path[0] & AMPH_MOVE) {
            path[0] -= AMPH_MOVE
        }
    })
    G.offensive.landing_hexes = []
}
