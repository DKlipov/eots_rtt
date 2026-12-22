P.china_offensive = {
    inactive: "confirm China Offensive",
    _begin() {
        if (is_china_coast_captured()) {
            L.impossible = 1
        } else {
            L.mods = get_china_offensive_modifiers()
        }
    },
    prompt() {
        if (L.impossible) {
            prompt(`China Offensive is not allowed -- all ports captured by the Allies.`)
            return
        }
        var r = L.mods.divisions - L.mods.burma_road - L.mods.air_support
        if (r >= 0)
            prompt(`China Offensive: Roll ${r} or lower. (${L.mods.divisions} divisions - ${L.mods.burma_road} Burma road - ${L.mods.air_support} air support)`)
        else
            prompt(`China Offensive: Roll below zero. (${L.mods.divisions} divisions - ${L.mods.burma_road} Burma road - ${L.mods.air_support} air support)`)
        button("roll")
    },
    roll() {
        if (!CLIENT_SIDE_SUPPLY) {
            check_supply()
        }
        var result = random(10)
        G.events[events.CHINA_OFFENSIVE.id] = G.turn
        var mods = L.mods
        mods.log.forEach(l => log(l))
        var success = result <= (mods.divisions - mods.burma_road - mods.air_support)
        log(`${dice_get_log_str(result, mods.burma_road + mods.air_support, JP)} <= ${mods.divisions} (${success ? "SUCCESS" : "FAILED"})`)
        if (success) {
            update_china_status(1)
        } else if (mods.air_support) {
            update_china_status(-1)
        }
        clear_undo()
        goto("end_action")
    },
}

P.displace_hq = {
    inactive: "withdraw an HQ",
    prompt() {
        prompt(`Choose an HQ to withdraw.`)
        HQ_LIST.forEach(u => {
            if (unit_on_board(u) && pieces[u].faction === R && (G.sid !== SOUTH_PACIFIC_SCENARIO || u !== HQ_CENTRAL_PACIFIC)) {
                action_unit(u)
            }
        })
    },
    unit(u) {
        push_undo()
        G.supply_cache[G.location[u]] -= (JP_HQ_UNITS << pieces[u].faction)
        eliminate(u)
        if (!check_sudden_death()) {
            goto("end_action")
        }
    },
}

P.return_hq = {
    inactive: "return an HQ",
    _begin() {
        check_supplied_hexes(G.active)
    },
    prompt() {
        if (!G.active_stack.length) {
            var hqs = []
            HQ_LIST.forEach(u => {
                if (G.location[u] > TURN_BOX && pieces[u].faction === R) {
                    hqs.push(u)
                }
            })
            hqs.forEach(action_unit)
            prompt(`Choose an HQ to return: ${units_str(hqs)}.`)

        } else {
            prompt(`Return ${unit_get_log_str(G.active_stack[0])} to a friendly controlled port.`)
            G.allowed_hexes.forEach(action_hex)
        }
    },
    unit(u) {
        push_undo()
        G.active_stack = [u]
        var allied_regions = ["Australia", "AMandates", "India", "NIndia", "Ceylon", "Hawaii"]
        G.allowed_hexes = get_hq_reinforcement_hexes(u).filter(h => {
            var piece = pieces[u]
            var region = get_map_data(h).region
            if (piece.faction === JP) {
                return region === "Japan"
            } else {
                return h === OAHU || allied_regions.includes(region)
            }
        })
    },
    action_hex(hex) {
        push_undo()
        log(`${unit_get_log_str(G.active_stack[0])} selected for early return.`)
        set_location(G.active_stack[0], hex)
        G.active_stack = []
        goto("end_action")
    }
}

function build_road(card, event) {
    activate_card(card)
    check_event(event)
    log(`Played to build CBI.`)
    log(`>CBI infrastructure built ${event.name}.`)
    goto("end_action")
}

P.offensive_segment = {
    _begin() {
        if (G.active === AP && get_hand(JP).find(c => cards[c].type === CANCEL)) {
            G.offensive.weather_rollback = copy_state()
        }
        check_supply()
    },
    inactive: "play a card",
    prompt() {
        prompt("Offensives Segment: Play a card.")
        if (G.passes[R] > 0) {
            button("pass")
        }
        var hand = get_hand(R)
        for (var i = 0; i < hand.length; i++) {
            var card = hand[i]
            action_card(card)
        }
    },
    card(c) {
        push_undo()
        goto("offensive_segment_card_action", {c: c})
    },
    pass() {
        push_undo()
        if (G.active === JP)
            log(`#JPassed`)
        else
            log(`#APassed`)
        G.passes[R] -= 1
        log(`${G.passes[R]} passes left.`)
        goto("end_action")
    },
}

function log_offensive_card() {
    if (G.active === JP)
        log(`#J${card_get_log_str(L.c)}`)
    else
        log(`#A${card_get_log_str(L.c)}`)
}

P.offensive_segment_card_action = {
    inactive: "select action",
    prompt() {
        prompt(`Perform action with ${card_get_log_str(L.c)}.`)
        V.selected_card = L.c
        get_allowed_actions(L.c).forEach(a => button(a))
    },
    ops() {
        push_undo()
        log_offensive_card()
        activate_card(L.c)
        G.offensive.type = OC
        log(`Played for ${cards[L.c].ops} OC.`)
        goto("offensive_sequence")
    },
    event() {
        push_undo()
        log_offensive_card()
        if (cards[L.c].pw && scenario_data().one_year) {
            goto("could_not_play_pw", {c: L.c})
        } else if (cards[L.c].type === MILITARY) {
            goto("event_then_offensive_sequence", {c: L.c})
        } else {
            G.offensive.offensive_card = L.c
            goto("play_default_event", {c: G.offensive.offensive_card})
        }
    },
    force_discard(){
        this.discard()
    },
    discard() {
        push_undo()
        log_offensive_card()
        activate_card(L.c)
        log(`${side_get_log_str(R)} discarded ${card_get_log_str(L.c)}.`)
        goto("end_action")
    },
    inter_service() {
        push_undo()
        log_offensive_card()
        activate_card(L.c)
        log(`Played to resolve Inter-Service Rivalry.`)
        set_inter_service(cards[L.c].faction, 0)
        goto("end_action")
    },
    jarhat() {
        push_undo()
        log_offensive_card()
        build_road(L.c, events.JARHAT_ROAD)
    },
    imphal() {
        push_undo()
        log_offensive_card()
        build_road(L.c, events.IMPHAL_ROAD)
    },
    ledo() {
        push_undo()
        log_offensive_card()
        build_road(L.c, events.LEDO_ROAD)
    },
    china_offensive() {
        push_undo()
        log_offensive_card()
        activate_card(L.c)
        log(`Played for Chinese Offensive.`)
        goto("china_offensive")
    },
    displace_hq() {
        push_undo()
        log_offensive_card()
        activate_card(L.c)
        log(`Played to withdraw HQ.`)
        goto("displace_hq")
    },
    return_hq() {
        push_undo()
        log_offensive_card()
        activate_card(L.c)
        log(`Played to return HQ.`)
        goto("return_hq")
    },
    future_offensive() {
        push_undo()
        if (G.active === JP)
            log(`#JFuture Offensive`)
        else
            log(`#AFuture Offensive`)
        log(`Designated FO card.`)
        future_offencive_card(L.c, G.turn)
        goto("end_action")
    }
}


function end_of_offensive_check() {
    check_occupation(false, G.turn)
    commit_into_turn_draw()
}

P.initiative_segment = script(`
    eval {
        if (G.hand[AP].length > G.hand[JP].length) {
            G.active = AP
        } else if (G.hand[JP].length > G.hand[AP].length) {
            G.active = JP
        } else {
            G.active = G.turn <= 4 ? 0 : 1
        }
        G.first_active = G.active
    }
    if (G.hand[JP].length !== G.hand[AP].length) {
        set G.active 1-G.active
        goto future_offensive
    }
`)


P.could_not_play_pw = {
    inactive: "undo illegal action",
    prompt() {
        prompt("During yearly scenarios all events that modify PW can only be played as OC.")
    }
}

P.future_offensive = {
    _begin() {
        L.pass = false
        if (G.future_offensive[G.active] <= 0) {
            end()
            return
        }
        var card = cards[G.future_offensive[G.active] > 0 ? G.future_offensive[G.active] : 0]
        if (card.type !== MILITARY || !event_hq_check(card)) {
            L.impossible = true
        }
    },
    inactive: "play future offensive card",
    prompt() {
        prompt("Initiative Segment: You may play your future offensives card to go first.")
        if (L.pass) {
            button("end_action")
            return
        }
        V.selected_card = G.future_offensive[G.active]
        if (!L.impossible) {
            button("event")
            action_card(V.selected_card)
        }
        button("skip")
    },
    card(c) {
        this.event()
    },
    event() {
        push_undo()
        if (G.active === JP)
            log(`#J${card_get_log_str(G.future_offensive[G.active])} (FO)`)
        else
            log(`#A${card_get_log_str(G.future_offensive[G.active])} (FO)`)
        if (G.active === AP && get_hand(JP).find(c => cards[c].type === CANCEL)) {
            G.offensive.weather_rollback = copy_state()
        }
        check_supply()
        goto("event_then_offensive_sequence", {c: G.future_offensive[G.active]})
    },
    skip() {
        if (L.impossible) {
            this.end_action()
            return
        } else {
            push_undo()
            L.pass = 1
        }
    },
    end_action() {
        log(`${(G.active === JP) ? "#J" : "#A"}FO card not played`)
        end()
    },
}

function event_hq_check(card) {
    if (!card.hq) {
        return true
    }
    for (var hq of card.hq) {
        if (unit_on_board(hq) && !set_has(G.oos, hq)) {
            return true
        }
    }
    return false
}

function is_imphal_build_enabled() {
    var mandalay = G.supply_cache[MANDALAY]
    var rangoon = G.supply_cache[RANGOON]
    var imphal = G.supply_cache[IMPHAL]
    return is_space_controlled(RANGOON, JP) && is_space_controlled(MANDALAY, JP)
        && (rangoon & JP_SUPPLY_PORT) && !(mandalay & AP_UNITS) && !(rangoon & AP_UNITS)
        && !(imphal & AP_UNITS) && is_space_controlled(IMPHAL, JP)
        && !((hex_to_int(2007) & AP_UNITS) && (hex_to_int(2107) & AP_UNITS))
}

function get_infrastructure_actions() {
    if (G.active === AP && check_nation_controlled(nations.INDIA, AP) && is_space_controlled(AKYAB, AP)) {
        if (!is_event_active(events.JARHAT_ROAD)) {
            return ["jarhat"]
        }
        var result = []
        if (!is_event_active(events.LEDO_ROAD)) {
            result.push("ledo")
        }
        if (!is_event_active(events.IMPHAL_ROAD)) {
            result.push("imphal")
        }
        return result
    }
    if (G.active === JP && !is_event_active(events.IMPHAL_ROAD) && is_imphal_build_enabled()) {
        return ["imphal"]
    }
    return []
}

function get_allowed_actions(num) {
    var card = cards[num]
    var result = []

    if ((num === TOJO_RESIGNS && G.turn >= 8 && !scenario_data().one_year) || (num === SOVIET_INVADE && card.can_play())) {
        return ["event"]
    } else if (num !== SOVIET_INVADE) {
        result.push("discard")
    }

    if ((card.type === MILITARY || card.type === POLITICAL || card.type === RESOURCE) && card.can_play()) {
        result.push("event")
    }
    if (num === SANDCRAB && result.includes("event")) {
        result.push("force_discard")
        return result
    }
    result.push("ops")
    if (G.sid !== BURMA_SCENARIO) {
        result.push("displace_hq")
    }
    if (HQ_LIST.some(u => G.location[u] > TURN_BOX && pieces[u].faction === R)
        && (R !== JP || G.sid !== SOUTH_PACIFIC_SCENARIO) && G.sid !== BURMA_SCENARIO) {
        result.push("return_hq")
    }
    if (card.ops >= 3) {
        if (G.inter_service[card.faction] && scenario_data().one_year) {
            result.push("inter_service")
        }
        if (G.sid !== SOUTH_PACIFIC_SCENARIO) {
            get_infrastructure_actions().forEach(a => result.push(a))
        }
        if (R === JP && G.turn - G.events[events.CHINA_OFFENSIVE.id] > 1 && G.events[events.CHINA_STATUS.id] < 5) {
            result.push("china_offensive")
        }
    }

    if (G.future_offensive[R] <= 0 && !card.reshuffle) {
        result.push("future_offensive")
    }
    return result
}






