function get_control_marker(h) {
    var capture = set_has(G.capture, h)
    if (capture && is_space_controlled(h, JP)) {
        return counters.capture_jp
    } else if (is_space_controlled(h, JP)) {
        return counters.control_jp
    } else if (h === MANCHURIA_1 || h === MANCHURIA_2) {
        return counters.control_sov
    } else if (G.sid === BURMA_SCENARIO || BR_NATIONS.includes(HEX_BY_NATION[h])) {
        return counters.control_br
    } else {
        return counters.control_us
    }
}

function is_show_control_hex(hex) {
    if (hex === KWAI_BRIDGE) {
        return G.sid === BURMA_SCENARIO || !is_event_active(events.KWAI_RIVER_BRIDGE)
    } else if (hex === KWAI_BRIDGE_1) {
        return !is_event_active(events.KWAI_RIVER_BRIDGE)
    } else if (hex === ATTU) {
        return G.sid === YEAR_1942_SCENARIO
    }
    return get_map_data(hex).control_bit >= 0
}

function should_show_hex_control(i, all_control, vassal_control) {
    var hn = HEX_BY_NATION[i]
    var cont = is_space_controlled(i, JP) ? JP : AP
    if ((cont === AP && set_has(G.capture, i) && !all_control) || !is_show_control_hex(i) || G.non_control && G.non_control.includes(i))
        return false
    var default_condition =
        (hn >= 0 && G.surrender[HEX_BY_NATION[i]] > 0 == cont) || (hn === -1 && cont === AP) || (hn < -1 && cont === JP) || (cont === JP && set_has(G.capture, i))
    var vassal_condition = set_has(JP_BOUNDARY_HEX, i) + 0 === cont
    if (
        map_info.hex_check(i) &&
        cont !== null &&
        (all_control || (!is_faction_units(i, AP) && !is_faction_units(i, JP))) &&
        (all_control || (!vassal_control && default_condition) || (vassal_control && vassal_condition))
    )
        return true
    return false
}

function update_hand(side) {
    var hand = G.hand[side]
    var fo_card, fo_card_id

    if (G.future_offensive[side] > 0) {
        fo_card = "card"
        fo_card_id = G.future_offensive[side]
        populate("hand", side, "card", G.future_offensive[side])
    } else if (G.events[events.FUTURE_OFFENSIVE_JP.id + side] > 0) {
        fo_card = "fo-card"
        fo_card_id = side
        populate("hand", side, "fo-card", side)
    }

    if (G.events[events.FUTURE_OFFENSIVE_JP.id + side] === G.turn) {
        populate(fo_card, fo_card_id, "fo-marker", side + 2)
    } else if (G.events[events.FUTURE_OFFENSIVE_JP.id + side] > 0) {
        if (side === AP)
            populate(fo_card, fo_card_id, "fo-marker", AP)
        else
            populate(fo_card, fo_card_id, "fo-marker", JP)
    }

    if (Array.isArray(G.hand[side])) {
        if (side === AP)
            populate_with_list("hand", side, "card", G.hand[side], "card ap c0")
        else
            populate_with_list("hand", side, "card", G.hand[side], "card jp c0")
    } else {
        if (side === AP)
            populate_generic("hand", side, "card ap c0", G.hand[side])
        else
            populate_generic("hand", side, "card jp c0", G.hand[side])
    }
}

function populate_unit_box(units, key, stacks) {
    var unit_category = ["faction", "class", "service"]
    var sorted_units = units.sort((f, s) => {
        var f_piece = pieces[f]
        var s_piece = pieces[s]
        return unit_category.reduce((sum, a, i) => {
            var mod = 0
            if (f_piece[a] === s_piece[a]) {
                mod = 0
            } else if (f_piece[a] > s_piece[a]) {
                mod = -1
            } else {
                mod = 1
            }
            return sum + Math.pow(10, unit_category.length - i) * mod
        }, 0)
    })
    for (var i = 0; i < sorted_units.length; i++) {
        var u = sorted_units[i]
        populate(key, Math.ceil((i + 1) / (sorted_units.length / stacks)) - 1, "unit", u)
        update_keyword("unit", u, "reduced",
            set_has(G.reduced, u) && !(pieces[u].notreplaceable && pieces[u].start_reduced)
        )
    }
}

function is_active_unit(u, piece) {
    if (LOCAL_STATUS) {
        return LOCAL_STATE.active_units && set_has(LOCAL_STATE.active_units, u)
    } else {
        return set_has(G.offensive.active_units[piece.faction], u) || piece.class === "hq" && G.offensive.active_hq.includes(u)
    }
}

function update_unit(u, location) {
    var piece = pieces[u]
    var one_step = piece.notreplaceable && piece.start_reduced
    populate("s-loc", location, "unit", u)

    update_keyword("unit", u, "reduced",
        (set_has(G.reduced, u) && !one_step) || location === ELIMINATED_BOX
        || pieces[u].class === "hq" && G.inter_service[pieces[u].faction]
    )

    if (is_active_unit(u, piece))
        update_keyword("unit", u, "activated")

    if (G.active_stack.includes(u)) {
        update_keyword("unit", u, "selected")
        update_rotation("unit", u, 22.5)
    }

    var battle = map_get(G.offensive.committed, u)
    var battle_ix = battle ? G.offensive.battle_names.indexOf(battle) : 0
    var path = map_get(G.offensive.paths, u)
    if (path) path = path[0]

    if (battle && set_has(G.offensive.battle_hexes, battle)) {
        populate_generic("unit", u, "marker conflict battle alpha" + battle_ix)
    } else if (battle && set_has(G.offensive.landing_hexes, battle)) {
        populate_generic("unit", u, "marker conflict landing alpha" + battle_ix)
    } else if (battle && (piece.parenthetical || piece.class === "ground")) {
        populate_generic("unit", u, "marker conflict battle gray alpha" + battle_ix)
    } else if (piece.organic && !(path & STRAT_MOVE) && G.offensive.organic.includes(u)) {
        populate_generic("unit", u, counters.organic_small)
    } else if (set_has(G.oos, u)) {
        populate_generic("unit", u, counters.oos_small)
    } else {
        for (var m of UNIT_MOVEMENT_MARKERS) {
            if (m.condition(u, piece, path)) {
                populate_generic("unit", u, m.counter)
                break // only first one that matches
            }
        }
    }

}

function draw_range(hexes) {
    for (var hex of hexes)
        if (set_has(ALL_BOARD_HEXES, hex))
            update_keyword("zoi_hex", hex, "range")
}

function update_role_info(who) {
    var hand_size = Array.isArray(G.hand[who]) ? G.hand[who].length : G.hand[who]
    var fo = G.events[events.FUTURE_OFFENSIVE_JP.id + who]
    var text = `${hand_size} cards`
    if (fo && fo < G.turn)
        text += " + FO"
    if (G.passes[who])
        text += `, ${G.passes[who]} passes`
    roles[who].stat.textContent = escape_text(text)
}

function action_menu_item(action) {
    var menu = $("#menu_" + action)
    if (V.actions && action in V.actions) {
        menu.hidden = false
        menu.classList.toggle("disabled", view.actions[action] === 0)
        return 1
    } else {
        menu.hidden = true
        return 0
    }
}

function action_menu(menu, action_list) {
    var x = 0
    for (var action of action_list)
        x += action_menu_item(action)
    $("#" + menu).hidden = (x === 0)
}

function on_update() {
    begin_update()

    L = {} // for shared rules/play code and client-side states

    // CLIENT-SIDE SUPPLY CHECK
    check_supply()

    // LOCAL ACTIONS (PART 1)
    on_update_local_actions()

    update_role_info(JP)
    update_role_info(AP)

    // Apply hidden from opponent unit damaged status
    map_for_each(G.offensive.damaged, (u, s) => {
        if (s > 2) {
            G.location[u] = ELIMINATED_BOX
        } else {
            set_add(G.reduced, u)
        }
    })
    if (G.pow <= 0) {
        G.capture = []
    }

    var supplied_hex = []
    for (var i = 1; i < pieces.length; ++i) {
        var loc = G.location[i]
        if (loc > 0) {
            if (!set_has(G.oos, i)) {
                set_add(supplied_hex, G.location[i])
            }
        }
    }
    // ^^^^

    // OVERLAY PATHS
    if (get_preference("show_paths") && G.offensive.paths.length > 0) {
        canvas_show()
        canvas_draw_paths()
    } else {
        canvas_hide()
    }

    // CONTROL MARKERS
    var all_control = document.body.classList.contains("hide-pieces")
    var vassal_control = get_preference("vassal_control")
    for (var i = 0; i < LAST_BOARD_HEX; i++) {
        if (should_show_hex_control(i, all_control, vassal_control)) {
            if (vassal_control)
                populate_generic("s-loc", i, get_control_marker(i) + " transparent")
            else
                populate_generic("s-loc", i, get_control_marker(i))
        }
    }

    // ELIMINATED GARRISONS
    for (var h of G.garr_elim)
        if (is_space_controlled(h, JP))
            populate_generic("s-loc", h, counters.no_garrison)

    // GARRISONS
    map_for_each(G.garrison, (h, count) => {
        var index = G.offensive.battle_names.indexOf(h) + 1
        if (count === 0)
            populate("s-loc", h, "garrison", index * 4)
        else {
            for (var j = 1; j <= count; ++j) {
                populate("s-loc", h, "garrison", index * 4 + j)
            }
        }
    })

    // ROADS
    var base_road_counters = get_preference("road_markers")
    for (var event of ROAD_EVENTS) {
        if (map_info.hex_check(event.keys[0])) {
            var is_road_event_active = G.events[event.id]
            update_show("road", event.id, !is_road_event_active && !base_road_counters)
            if (event === events.KWAI_RIVER_BRIDGE && is_road_event_active)
                populate("s-loc", event.keys[0], "event-marker", event.id)
            if (event !== events.KWAI_RIVER_BRIDGE && !is_road_event_active && base_road_counters)
                populate("s-loc", event.keys[0], "event-marker", event.id)
        }
    }

    // TOKYO EXPRESS
    if (G.events[events.TOKYO_EXPRESS.id] > 0) {
        populate("s-loc", G.events[events.TOKYO_EXPRESS.id], "event-marker", events.TOKYO_EXPRESS.id)
    }

    // POWs
    if (G.pow > 0) {
        for (var h of G.capture)
            if (is_space_controlled(h, AP))
                populate_generic("s-loc", h, counters.pow)
    }

    // UNITS
    var first_turn = Math.min(map_info.turn_a, map_info.turn_b)
    var last_turn = Math.max(map_info.turn_a, map_info.turn_b)
    var eliminated = []
    var delayed = []
    for (var u = 1; u < pieces.length; ++u) {
        var location = G.location[u]
        var turn = location - TURN_BOX
        if (location > TURN_BOX && (turn < first_turn || turn > last_turn)) {
            eliminated.push(u)
        } else if (location > TURN_BOX) {
            populate("turn", turn, "unit", u)
            update_keyword("unit", u, "reduced", set_has(G.reduced, u))
        } else if (location === ELIMINATED_BOX && (!pieces[u].notreplaceable || is_action("unit", u))) {
            eliminated.push(u)
        } else if (location === DELAYED_BOX) {
            delayed.push(u)
        } else if (location >= 0 && location <= LAST_BOARD_HEX || set_has(ON_MAP_PLACE, location)) {
            update_unit(u, location)
        }
    }
    if (G.offensive.offensive_card > 0 && G.offensive.type === EC && cards[G.offensive.offensive_card].on_update) {
        cards[G.offensive.offensive_card].on_update()
    }
    if (G.offensive.counter_offensive_card > 0 && cards[G.offensive.counter_offensive_card].on_update) {
        cards[G.offensive.counter_offensive_card].on_update()
    }
    populate_unit_box(eliminated, "eliminated", 4)
    populate_unit_box(delayed, "delayed", BOARD_ID === SOUTH_PACIFIC_SCENARIO ? 2 : 3)

    if (G.unselect)
        for (var u of G.unselect)
            update_keyword("unit", u, "unselect")

    // OUT OF SUPPLY MARKERS
    var oos_hex_set = []
    for (i = 0; i < G.oos.length; i++) {
        var hex = G.location[G.oos[i]]
        if (set_has(ALL_BOARD_HEXES, hex) && !set_has(oos_hex_set, hex) && !set_has(supplied_hex, hex)) {
            populate("s-loc", hex, "top", hex)
            if (hex < LAST_BOARD_HEX && HQ_LIST.some(hq =>
                G.location[hq] < LAST_BOARD_HEX &&
                pieces[hq].faction === pieces[G.oos[i]].faction &&
                in_range_on_map(G.location[hq], pieces[hq].cr, [hex], pieces[hq].faction).length
            ))
                update_keyword("top", hex, "oos")
            else
                update_keyword("top", hex, "isolated")
            set_add(oos_hex_set, hex)
        }
    }

    // ZONE OF INFLUENCE
    if (get_preference("show_zoi")) {
        for (var hex of ALL_BOARD_HEXES) {
            const zoi_state = G.supply_cache[hex]
            update_keyword("zoi_hex", hex, "lrb", (zoi_state & 6) === 2)
            update_keyword("zoi_hex", hex, "contested", (zoi_state & 3) === 3)
            update_keyword("zoi_hex", hex, "jp", (zoi_state & 1) === 1)
            update_keyword("zoi_hex", hex, "ap", (zoi_state & 2) === 2)
        }
    }

    // STACKING VIOLATIONS
    if (G.violations.length > 0) {
        for (var h of G.violations)
            update_keyword("action_hex", h, "violation")
        update_text_html("violations", 0, "<b>STACKING VIOLATIONS:</B>\n" + escape_text(G.violations.map(hex_get_log_str).join(", ")) + ".")
    }

    // CARDS
    update_hand(JP)
    update_hand(AP)
    for (let c of G.offensive.active_cards)
        populate("hand", 2, "card", c)
    if (V.selected_card)
        update_keyword("card", V.selected_card, "selected")

    for (var h of G.offensive.battle_hexes)
        populate("s-loc", h, "battle", G.offensive.battle_names.indexOf(h))

    var commited_landing = []
    map_for_each(G.offensive.committed, (k, v) => set_add(commited_landing, v))
    for (var h of G.offensive.landing_hexes)
        if (get_map_data(h).named && is_space_controlled(h, 1 - G.offensive.attacker) && has_zoi(h, 1 - G.offensive.attacker)
            || set_has(commited_landing, h))
            populate("s-loc", h, "landing", G.offensive.battle_names.indexOf(h))

    // MISC MARKERS

    populate("track-isr", JP, "marker-isr", JP)
    populate("track-isr", AP, "marker-isr", AP)
    update_keyword("marker-isr", JP, "reduced", !G.inter_service[JP])
    update_keyword("marker-isr", AP, "reduced", !G.inter_service[AP])

    populate("track-pw", G.political_will, "marker-pw", 0)
    populate("track-wie", G.wie, "marker-wie", 0)

    populate("track-china", Math.min(5, G.events[events.CHINA_STATUS.id]), "marker-china", 0)
    if (G.sid !== SOUTH_PACIFIC_SCENARIO) {
        populate("track-india", Math.max(0, 4 - G.events[events.INDIA_STATUS.id]), "marker-india", 0)
        update_keyword("marker-india", 0, "reduced", G.surrender[nations.INDIA.id])
        populate("track-burma", 2 - G.burma_road, "marker-burma", 0)
        update_keyword("marker-burma", 0, "reduced", G.events[events.HUMP.id])
        populate("track-divisions", G.china_divisions + 1, "marker-divisions", 0)
    }

    // TURN MARKERS

    var first_turn = Math.min(map_info.turn_a, map_info.turn_b)
    var last_turn = Math.max(map_info.turn_a, map_info.turn_b)

    for (var key in nations) {
        var nation = nations[key]
        if (nation.counter) {
            var hex = nation.counter_hex
            var value = G.surrender[nation.id]
            if (nation.id === nations.MARSHALL.id)
                value = G.events[events.MARSHALL_CAPTURED.id]
            if (value >= first_turn && value <= last_turn)
                populate("turn", value, "nation-marker-turn", nation.id)
            if (hex && value > 0 && !vassal_control && map_info.hex_check(hex_to_int(hex)))
                populate("s-loc", hex_to_int(hex), "nation-marker-map", nation.id)
        }
    }

    for (i = 0; i < TURN_MARKERS.length; i++) {
        const marker = TURN_MARKERS[i]
        var v = marker.value(G)
        if (Array.isArray(v)) {
            v.forEach((val) => {
                if (val >= first_turn && val <= last_turn) {
                    populate("turn", val, "turn-marker-multiple", val + i * 12)
                }
            })
        } else if (v >= first_turn && v <= last_turn) {
            populate("turn", v, "turn-marker", i)
            if (marker.reduced?.(G))
                update_keyword("turn-marker", i, "reduced")
        }
    }

    // TRACK MARKERS

    for (i = 0; i < TRACK_MARKERS.length; i++) {
        const marker = TRACK_MARKERS[i]
        var value = marker.value(G)
        if (value > 0 || marker.always_show?.(G)) {
            populate("track", value % 10, "track-marker", i)
            var reduced = marker.reduced?.(G) || value >= 10
            if (reduced)
                update_keyword("track-marker", i, "reduced")
            if (marker.gray?.(G))
                update_keyword("track-marker", i, "gray")
        }
    }

    // LOCAL ACTIONS (PART 2)

    if (LOCAL_STATUS) {
        P[LOCAL_STATUS].on_update()
    }

    // HIDDEN IN A MENU BUTTONS

    action_menu("extra_card_action_menu", [
        "china_offensive",
        "displace_hq",
        "return_hq",
        "jarhat",
        "imphal",
        "ledo",
        "inter_service",
        "discard"
    ])

    // BUTTONS

    action_button("play_card", "Choose card")
    action_button("to_unit", "Rebuild unit")
    action_button("roll", "Roll")

    action_button("awaiting", "Prompt")
    action_button("continue", "Continue")
    action_button("bonus", "Use Bonus")
    action_button("event", "Event")
    action_button("ops", "Operations")
    action_button("hold", "Take")
    action_button("advanced_move", "More options")
    action_button("no_move", "No move")
    action_button("eliminate", "Eliminate")
    action_button("con_eliminate", "Eliminate")
    action_button("eliminate_pbm", "Eliminate")
    action_button("stop", "Stop")
    action_button("displace", "Displace")
    action_button("divisions_button", "Reduce divisions track")//Looks to long for button. "Reduce div"?

    // action_button("inter_service", "Remove ISR")
    action_button("future_offensive", "FO")

    /*
    action_button("china_offensive", "China Offensive")
    action_button("displace_hq", "Withdraw HQ")
    action_button("return_hq", "Early HQ Return")
    action_button("jarhat", "Jarhat road")
    action_button("imphal", "Imphal road")
    action_button("ledo", "Ledo road")
    action_button("discard", "Discard")
    */
    action_button("force_discard", "Discard")
    action_button("all", "Choose all")
    action_button("pass", "Pass")
    action_button("skip", "Skip")
    action_button("skip_pbm", "Skip")
    action_button("range", "Range")

    action_button("confirm", "Confirm")
    action_button("next", "Next")
    action_button("delay", "Delay")
    action_button("no_organic", "Disable organic")
    action_button("avoid_zoi", "Avoid ZOI")
    action_button("strat_move", "Strategic")
    action_button("amphibious", "Amphibious")
    action_button("ground_move", "Ground")
    action_button("extended_air", "Extended range")
    action_button("barges", "Barges")

    // client modes
    action_button("hqr_supply", "Supply")
    action_button("hqr_activation", "Activation")
    action_button("hqr_isolation", "Isolation")

    action_button("end_action", "End action")
    action_button("done", "Done")

    action_button("redo", "Redo")
    action_button("undo", "Undo")

    end_update()

    // trigger log expansion if snapshot view goes beyond the start
    show_full_log_if_needed()
}
