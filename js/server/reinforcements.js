function store_on_map_hq() {
    G.place_able_hq = []
    HQ_LIST.forEach(hq => {
        if (G.location[hq] < LAST_BOARD_HEX) {
            set_add(G.place_able_hq, hq)
        }
    })
}

function wie_roll_result() {
    if (G.wie >= 10) {
        return 7
    } else if (G.wie >= 8) {
        return 5
    } else if (G.wie >= 6) {
        return 3
    } else if (G.wie >= 3) {
        return 1
    }
    return 0
}

function try_delay_reinforcement(u, piece, location) {
    if (G.active === JP || location === DELAYED_BOX || set_has(G.not_delayed, u) || piece.class === "hq" || u === B_29_1 || u === B_29_2) {
        set_delete(G.not_delayed, u)
        return false
    }
    var result = G.wie > 2 || piece.service === "army" && G.inter_service[AP] || (is_event_active(events.PANAMA_CANAL) === G.turn - 1)
    if (result) {
        set_location(u, DELAYED_BOX)
        if (could_sent_to_europe(u)) {
            set_add(L.europe, u)
        }
    }
    return result
}

function could_sent_to_europe(u) {
    var piece = pieces[u]
    return (piece.faction === AP && G.wie >= 3 && (piece.service === "army" || piece.type === "cve") && !piece.b29)
}

function sent_to_europe(u) {
    var result = false
    if (!could_sent_to_europe(u)) {
        return result
    }
    var modifier = wie_roll_result() + G.inter_service[AP]
    var roll = random(10)
    clear_undo()
    result = roll <= modifier
    log(`>${unit_get_log_str(u)}: ${dice_get_log_str(roll, 0, AP)} > ${modifier}${result ? " (FAILED)" : ""}.`)
    if (result) {
        displace_to_turn(u, 3)
    }
    return result
}

function get_unit_reinforcement_hexes(u) {
    if (L.oos) {
        L.oos.forEach(u => {
            set_add(G.oos, u)
            if (pieces[u].class === "hq") {
                G.supply_cache[G.location[u]] |= pieces[u].supply
            }
        })
    }
    HQ_LIST.forEach(u => {
        if (G.location[u] < LAST_BOARD_HEX && !set_has(G.oos, u)) {
            G.supply_cache[G.location[u]] |= pieces[u].supply
        }
    })
    var piece = pieces[u]
    var faction = piece.faction
    var result = []
    if (piece.service === "ch") {
        return [KUNMING]
    }
    var i = hex_to_int(1308)
    for (var i = 0; i < LAST_BOARD_HEX; i++) {
        var map_data = get_map_data(i)
        if ((piece.class === "air" && map_data.airfield && i !== AIR_FERRY || piece.class !== "air" && map_data.port)
            && is_space_controlled(i, faction)
            && check_unit_supply(i, u, piece)
            && !has_non_n_zoi(i, 1 - faction)
            && !is_overstack(i, u)) {
            set_add(result, i)
        }
    }
    if (faction === AP && piece.class === "air" && G.burma_road < 2 && G.events[events.CHINA_STATUS.id] < 5 && !is_overstack(CHINA_BOX, u)
        && (!piece.b29 || G.location[B_29_1] !== CHINA_BOX && G.location[B_29_2] !== CHINA_BOX)) {
        set_add(result, CHINA_BOX)
    }
    if (globalThis.RTT_FUZZER && result.length === 0) {
        result = HQ_LIST.filter(u => pieces[u].faction === faction && G.location[u] < LAST_BOARD_HEX)
    }
    return result
}

function get_hq_reinforcement_hexes() {
    if (L.oos) {
        L.oos.forEach(u => set_add(G.oos, u))
    }
    var result = []
    const faction = G.active
    var supply = G.active === AP ? JOINT_SUPPLIED_HEX : JP_SUPPLIED_HEX
    var queue = []
    var overland_set = []
    var hqs = []
    HQ_LIST.forEach(u => set_add(hqs, G.location[u]))
    for (var i = 0; i < LAST_BOARD_HEX; i++) {
        if (is_supply_source(i, supply, faction)) {
            queue.push(i)
            overland_set[i] = 3
            if (get_map_data(i).port && is_space_controlled(i, faction) && !set_has(hqs, i) && !has_non_n_zoi(i, 1 - faction)) {
                set_add(result, i)
            }
        }
    }
    for (var i = 0; i < queue.length; i++) {
        var item = queue[i]
        var nh_list = get_near_hexes(item)
        const MD = get_map_data(item)
        const overland = overland_set[item] & 1
        const non_neutral_zoi_s = has_non_n_zoi(item, 1 - faction)
        const friendly_port_s = supply_port(item, faction)
        const occupied_land_s = G.supply_cache[item] & JP_GAH_UNITS << (1 - faction) && !(G.supply_cache[item] & JP_GAH_UNITS << faction)
        const oversea = overland_set[item] & 2
        for (var j = 0; j < nh_list.length; j++) {
            var nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            var reachable = false
            const friendly_port = friendly_port_s || supply_port(nh, faction)
            const occupied_land = occupied_land_s || G.supply_cache[nh] & JP_GAH_UNITS << (1 - faction) && !(G.supply_cache[nh] & JP_GAH_UNITS << faction)
            if (!(overland_set[nh] & 1) && (overland || friendly_port) && MD.edges_int & GROUND << 5 * j && !occupied_land) {
                reachable = true
                overland_set[nh] |= 1
            }
            const non_neutral_zoi = non_neutral_zoi_s || has_non_n_zoi(nh, 1 - faction)
            if (!(overland_set[nh] & 2) && (oversea || friendly_port) && MD.edges_int & WATER << 5 * j && !non_neutral_zoi) {
                reachable = true
                overland_set[nh] |= 2
            }
            if (reachable) {
                queue.push(nh)
            }
            if (reachable && get_map_data(nh).port && is_space_controlled(nh, faction) && !set_has(hqs, nh) && !has_non_n_zoi(nh, 1 - faction)) {
                set_add(result, nh)
            }
        }
    }
    return result
}

function is_reinforcement_denied(piece) {
    return (piece.service === "au" && is_event_active(events.AUSTRALIA_SURRENDER) && !set_has(G.reduced, piece.u))
        || (piece.service === "ind" && G.surrender[nations.INDIA.id])
        || (L.INDEPENDENCE_CAMPAIGN && piece.class === "ground" &&
            (piece.service === "ind" || piece.service === "au" || piece.service === "br"))
}

function update_reinf_active() {
    if (L.unit_reinforcement.length) {
        P.reinforcement_segment.unit(L.unit_reinforcement[0])
    } else {
        G.active_stack = []
    }
}

P.reinforcement_segment = {
    _begin() {
        L.logged = 0
        check_supplied_hexes(G.active)
        L.oos = []
        if (G.wie <= 7 && G.active === AP && G.sid !== BURMA_SCENARIO) {
            change_asp(AP, 1)
        } else if (G.active === AP && G.wie >= 7) {
            log(`No Allied ASP reinforcement (WiE ${get_wie_level()}).`)
        }
        L.hq_reinforcement = []
        L.unit_reinforcement = []
        L.europe = []
        L.europe1 = []
        var reinforcement_hex = G.active === AP ? AP_REINF : JP_REINF
        var delayed_units = []
        for_each_unit((u, piece, location) => {
            var fine = piece.faction === G.active
                && (piece.reinforcement === G.turn && location === NON_PLACED_BOX
                    || location === DELAYED_BOX
                    || location === TURN_BOX + G.turn)
            if (!fine) {
                return
            }
            if (piece.reinforcement === G.turn && piece.start_reduced) {
                set_add(G.reduced, u)
            }
            if (piece.service === "au" && is_event_active(events.AUSTRALIA_SURRENDER)) {
                log(`Unit eliminated due to Australia surrender.`)
                eliminate_permanently(u)
                return
            } else if (piece.service === "ind" && G.surrender[nations.INDIA.id]) {
                log(`Unit eliminated due to India surrender.`)
                eliminate_permanently(u)
                return
            }
            if (try_delay_reinforcement(u, piece, location)) {
                delayed_units.push(u)
                return
            }
            set_location(u, reinforcement_hex)
            if (piece.class === "hq") {
                set_add(L.hq_reinforcement, u)
            }
            set_add(L.unit_reinforcement, u)
        })
        if (L.hq_reinforcement.length) {
            L.allowed_hexes = get_hq_reinforcement_hexes()
        }
        if (delayed_units.length && G.active === AP && (is_event_active(events.PANAMA_CANAL) === G.turn - 1) && G.wie < 3) {
            log(`Allied reinforcements delayed due to Panama canal attack: ${units_str(delayed_units)}.`)
        } else if (delayed_units.length && G.wie <= 2 && G.inter_service[AP]) {
            log(`US army reinforcements delayed due to ISR: ${units_str(delayed_units)}.`)
        } else if (delayed_units.length) {
            log(`Allied reinforcements delayed: ${units_str(delayed_units)}.`)
        }
        update_reinf_active()
        if (L.hq_reinforcement.length === 0 && L.unit_reinforcement.length === 0 && !L.europe.length) {
            log("No possible reinforcements.")
            end()
            return
        }
    },
    inactive: "place reinforcements",
    prompt() {
        if (L.europe.length) {
            prompt(`Reinforcements: Sent to Europe die roll for ${L.europe.length} eligible delayed units.`)
            button("roll")
            return
        }
        if (G.active_stack.length) {
            L.allowed_hexes.forEach(action_hex)
            if (L.allowed_hexes.length === 0) {
                prompt(`Reinforcements: Cannot place ${unit_get_log_str(G.active_stack[0])} anywhere.`)
                button("delay")
            } else {
                prompt(`Reinforcements: Place ${unit_get_log_str(G.active_stack[0])}.`)
            }
        } else if (L.europe1.length > 0) {
            prompt(`Reinforcements: Sent to Europe die roll for ${L.europe1.length} eligible delayed units.`)
            button("roll")
            return
        } else {
            prompt(`Reinforcements: Done.`)
        }
        var hq_in_list = false
        L.hq_reinforcement.forEach(hq => {
            if (!L.unit_reinforcement.includes(hq)) {
                return
            }
            hq_in_list = true
            if (G.active_stack.length && G.active_stack[0] !== hq) {
                action_unit(hq)
            }
        })
        if (hq_in_list) {
            return
        }
        L.unit_reinforcement.forEach(u => {
            if (G.active_stack.length && G.active_stack[0] !== u) {
                action_unit(u)
            }
        })
        if (!L.unit_reinforcement.length) {
            button("done")
        }
    },
    roll() {
        log(`Sent to Europe, ${wie_roll_result()} (WIE)${G.inter_service[AP] ? " +1 (ISR)" : ""}:`)
        if (L.europe1.length) {
            L.europe = L.europe1
        }
        L.europe.forEach(u => sent_to_europe(u))
        L.europe = []
        L.europe1 = []
        clear_undo()
    },
    unit(u) {
        G.active_stack = [u]
        if (pieces[u].class !== "hq") {
            L.allowed_hexes = get_unit_reinforcement_hexes(u)
            if (G.sid === BURMA_SCENARIO && (G.turn === 8 && u === jp_army(29) || G.turn === 9 && u === B_29_1)) {
                // 17.11.17. Turn 8 Japanese reinforcements: 29th Army (reduced) arrives
                //in Rangoon if it is Japanese controlled else it is lost.
                // 17.11.18. Turn 9 Allied reinforcements: US B29. If China has not
                // surrendered and the Allies have an eligible airbase in Northern
                // India the B29 arrives in the Air Units in China Box.
                L.allowed_hexes = L.allowed_hexes.filter(hex => hex === RANGOON && u === jp_army(29) || hex === CHINA_BOX && u === B_29_1)
            }
        } else {
            L.allowed_hexes = get_hq_reinforcement_hexes()
        }
    },
    action_hex(hex) {
        push_undo()
        if (!L.logged) {
            log(`${G.active ? "Allied" : "Japanese"} reinforcements:`)
            L.logged = 1
        }
        set_delete(L.unit_reinforcement, G.active_stack[0])
        set_location(G.active_stack[0], hex)
        set_add(L.oos, G.active_stack[0])
        if (pieces[G.active_stack[0]].class === "hq") {
            set_delete(L.allowed_hexes, hex)
            G.supply_cache[hex] |= pieces[G.active_stack[0]].supply
            G.supply_cache_id++
        }
        update_reinf_active()
    },
    delay() {
        push_undo()
        if (!L.logged) {
            log(`${G.active ? "Allied" : "Japanese"} reinforcements:`)
            L.logged = 1
        }
        if (G.sid === BURMA_SCENARIO) {
            eliminate_permanently(G.active_stack[0])
        } else {
            set_location(G.active_stack[0], DELAYED_BOX)
            log(`${unit_get_log_str(G.active_stack[0])} voluntarily delayed to next turn.`)
        }
        if (could_sent_to_europe(G.active_stack[0])) {
            set_add(L.europe1, G.active_stack[0])
        }
        set_delete(L.unit_reinforcement, G.active_stack[0])
        update_reinf_active()
    },
    done() {
        push_undo()
        end()
    }
}

P.replacement_segment = {
    _begin() {
        L.logged = false
        if (G.active === JP && L.replacement_points && L.replacement_points[NAVAl_REP]) {
            G.reinforcements[NAVAl_REP] += L.replacement_points[NAVAl_REP]
        }
        if (G.active === JP && L.replacement_points && L.replacement_points[AIR_REP]) {
            G.reinforcements[AIR_REP] += L.replacement_points[AIR_REP]
        }
        check_supplied_hexes(G.active)
        L.oos = []
        if (L.scheduled_points) {
            scenario_data().replacement_points()
        }
        L.divisions_used = 0
        L.replacable_units = []
        L.allowed_hexes = []
        L.returned = []
        for_each_unit((u, piece, location) => {
            if (piece.faction === G.active
                && !piece.notreplaceable
                && !is_reinforcement_denied(piece)
                && !set_has(G.oos, u)
                && !has_non_n_zoi(location, 1 - piece.faction)
                && (location === ELIMINATED_BOX || set_has(G.reduced, u) && (location === CHINA_BOX || location < LAST_BOARD_HEX))
                && (location !== ELIMINATED_BOX || piece.service !== "ch" || G.burma_road < 2)
            ) {
                set_add(L.replacable_units, u)
            }
        })
        trigger_event("before_replacement")
    },
    inactive: "use replacements",
    prompt() {
        if (L.skip) {
            prompt("Replacements: Are you sure you want to skip placing replacements?")
            button("confirm")
            return
        }
        var ru = L.replacable_units.filter(u => L.replacement_points[pieces[u].replacement] > 0)
        var not_used_unground = L.divisions_used <= 0 || L.replacement_points[GROUND_REP] <= 0
        if (G.active_stack.length > 0) {
            prompt(`Replacements: Place ${unit_get_log_str(G.active_stack[0])}.`)

            L.allowed_hexes.forEach(action_hex)
            if (L.allowed_hexes.length === 0) {
                V.prompt += " No valid placement hex exists."
                return
            }
            ru.forEach(u => {
                if (G.location[u] === ELIMINATED_BOX)
                    action_unit(u)
            })
            L.returned.forEach(u => {
                if (G.active_stack[0] !== u)
                    action_unit(u)
            })
            return
        }
        if (!ru.length) {
            button("done")
        } else if (not_used_unground) {
            button("skip")
        }
        if (L.divisions && L.replacable_units.some(u => pieces[u].class === "ground")) {
            action("divisions", 0)
            button("divisions_button")
        }

        if (ru.length === 0 && !L.divisions)
            prompt(`Replacements: Done.`)
        else
            prompt(`Replacements: Reinforce ${print_reinforcements()}.`)

        if (!not_used_unground)
            V.prompt += " Ground replacements should be spent."
        ru.forEach(action_unit)

    },
    divisions_button() {
        this.divisions()
    },
    divisions() {
        push_undo()
        if (!L.logged) {
            log(`${G.active ? "Allied" : "Japanese"} replacements:`)
            L.logged = 1
        }
        L.divisions -= 1
        G.china_divisions -= 1
        L.divisions_used++
        log(`>Divisions in China to ${G.china_divisions}.`)
        if (L.replacement_points[GROUND_REP]) {
            L.replacement_points[GROUND_REP]++
        } else {
            L.replacement_points[GROUND_REP] = 1
        }
    },
    action_hex(hex) {
        push_undo()
        if (!L.logged) {
            log(`${G.active ? "Allied" : "Japanese"} replacements:`)
            L.logged = 1
        }
        set_location(G.active_stack[0], hex)
        set_delete(L.returned, G.active_stack[0])
        G.active_stack = []
        if (L.returned.length) {
            G.active_stack = [L.returned[0]]
            L.allowed_hexes = get_unit_reinforcement_hexes(L.returned[0])
            trigger_event("before_place_replacement")
        }
    },
    unit(u) {
        if (G.location[u] === get_service_reinf_hex()) {
            G.active_stack = [u]
            L.allowed_hexes = get_unit_reinforcement_hexes(u)
            trigger_event("before_place_replacement")
            return
        }

        push_undo()
        if (!L.logged) {
            log(`${G.active ? "Allied" : "Japanese"} replacements:`)
            L.logged = 1
        }
        if (set_has(G.reduced, u)) {
            set_delete(G.reduced, u)
            set_delete(L.replacable_units, u)
            log(`>${unit_get_log_str(u)} to full strength.`)
        } else {
            set_add(G.reduced, u)
            set_add(L.oos, u)
            G.active_stack = [u]
            G.location[u] = get_service_reinf_hex()
            set_add(L.returned, u)
            if (pieces[u].b29) {
                G.b29u |= B29_REPLACED << pieces[u].b29
            }
            L.allowed_hexes = get_unit_reinforcement_hexes(u)
            trigger_event("before_place_replacement")
        }
        L.replacement_points[pieces[u].replacement] -= 1
        if (G.active === JP && (pieces[u].replacement === AIR_REP || pieces[u].replacement === NAVAl_REP)) {
            G.reinforcements[pieces[u].replacement] -= 1
        }
    },
    skip() {
        push_undo()
        L.skip = 1
    },
    confirm() {
        this.done()
    },
    done() {
        push_undo()
        end()
    }
}
