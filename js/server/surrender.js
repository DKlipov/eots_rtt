function china_surrender() {
    change_political_will(-nations.CHINA.pw, "China surrenders")
    var units = [ap_army("5_cn"), ap_army("6_cn"), ap_army("66_cn")]
    units.forEach(u => {
        eliminate_permanently(u)
    })
    for_each_unit((u, piece, location) => {
        if (location === CHINA_BOX) {
            displace_to_turn(u, 1, false)
        }
    })
    if (!events.ALLIED_NATIONS_SURRENDERS.nations.some(n => !G.surrender[n])) {
        check_event(events.ALLIED_NATIONS_SURRENDERS)
    }
    G.surrender[nations.CHINA.id] = G.turn
}

P.india_surrender = {
    _begin() {
        if (G.events[events.INDIA_STATUS.id] !== 4 || G.surrender[nations.INDIA.id]) {
            end()//stable or already executed
            return
        }
        G.active = AP
        L.hex_to_retreat = []
        L.unit_to_retreat = []
        for_each_unit((u, piece, location) => {
            var in_india = unit_on_board(u) && nations.INDIA.regions.includes(get_map_data(location).region)
            if ((piece.service === "ind" && location <= LAST_BOARD_HEX || in_india) && piece.class !== "hq") {
                set_add(L.unit_to_retreat, u)
            } else if (piece.service === "ind") {
                eliminate_permanently(u)
            }
        })
        G.surrender[nations.INDIA.id] = G.turn
        if (!L.unit_to_retreat.length) {
            this.update_control()
        }
        if (G.sid === BURMA_SCENARIO) {
            var vp = get_victory()
            log("Scoring:")
            vp.text.forEach(t => log(">" + t))
            log(`#GTotal VP: ${vp.vp}`)
            finish(JP, "Japanese Victory - India Surrender.")
            return
        }
        check_supplied_hexes(AP)
    },
    inactive: "execute India surrender sequence",
    prompt() {
        if (G.active_stack.length) {
            var text = `Emergency move P${G.active_stack[0]}`
            L.hex_to_retreat.forEach(action_hex)

            var piece = pieces[G.active_stack[0]]
            if (piece.service === "army" || piece.service === "navy" || piece.service === "us") {
                button("no_move")
            } else if (!L.hex_to_retreat.length) {
                text = `Eliminate P${G.active_stack[0]}`
                button("eliminate")
            }
            prompt(`India Surrender: ${text}.`)
        } else if (L.unit_to_retreat.length) {
            prompt(`India Surrender: Choose unit to emergency move.`)
            L.unit_to_retreat.forEach(action_unit)
        }
        if (!G.active_stack.length && (!L.unit_to_retreat.length ||
            array_count(L.unit_to_retreat,
                u => pieces[u].service === "army" || pieces[u].service === "navy" || pieces[u].service === "us") === L.unit_to_retreat.length)) {
            prompt(`India Surrender: Confirm emergency moves.`)
            button("done")
        }
    },
    eliminate() {
        push_undo()
        eliminate_permanently(G.active_stack[0])
        G.active_stack = []
    },
    no_move() {
        push_undo()
        G.active_stack = []
    },
    unit(u) {
        push_undo()
        G.active_stack = [u]
        set_delete(L.unit_to_retreat, u)
        L.hex_to_retreat = nations.INDIA.retreat_hexes.map(h => hex_to_int(h))
            .filter(h => is_space_controlled(h, AP) && !has_non_n_zoi(h, JP) && !is_overstack(h, u) && check_unit_supply(h, u, pieces[u]))
        if (pieces[u].service === "ind" || pieces[u].service === "bu") {
            L.hex_to_retreat = []
        }
    },
    action_hex(hex) {
        push_undo()
        set_location(G.active_stack[0], hex)
        G.active_stack = []
    },
    update_control() {
        var regions = ["India", "NIndia", "Ceylon"]
        HQ_LIST.forEach(hq => {
            var loc = G.location[hq]
            if (loc < LAST_BOARD_HEX && pieces[hq].service === "br" && regions.includes(get_map_data(loc).region)) {
                eliminate(hq)
            }
        })
        G.non_control = []
        if (!is_faction_units(MADRAS, AP)) {
            set_add(G.non_control, MADRAS)
            log(`${hex_get_log_str(MADRAS)} uncontrolled.`)
        }
        if (!is_faction_units(hex_to_int(1805), AP)) {
            set_add(G.non_control, hex_to_int(1805))
            log(`${hex_get_log_str(hex_to_int(1805))} uncontrolled.`)
        }
    },
    done() {
        push_undo()
        check_units()
        this.update_control()
        end()
    }
}

function check_nation_surrender(nation) {
    if (!check_nation_controlled(nation, G.surrender[nation.id] ? AP : JP)) {
        return false
    }
    var faction = (G.surrender[nation.id] ? AP : JP)
    G.surrender[nation.id] = (faction === AP) ? 0 : G.turn
    log(`${nation.name} ${faction === JP ? "surrender" : "liberated"}.`)
    if (nation.pw) {
        L.pw += nation.pw * (G.surrender[nation.id] ? -1 : 1)
    }
    return true
}

function set_control_over_nation(nation, only_ground = true) {
    clear_supply_cache(CLEAN_UNITS_MASK)
    for_each_unit_on_map(mark_unit)
    var faction = G.surrender[nation.id] ? JP : AP
    if (faction === AP) {
        only_ground = false
    }
    var captured = []
    for (var i = 1; i < LAST_BOARD_HEX; i++) {
        var hex_data = get_map_data(i)
        if (!nation.regions.includes(hex_data.region)) {
            continue
        }
        var no_enemy_units = (only_ground && !is_faction_ground_units(i, 1 - faction)) || !is_faction_units(i, 1 - faction)
        var control_changed = is_controllable_hex(i) && no_enemy_units && !is_space_controlled(i, faction)
        if (control_changed) {
            capture_hex(i, faction, true)
            captured.push(i)
        }
    }
    if (captured.length) {
        log(`>${side_get_log_str(faction)} captured: ${format_details(captured.length + " hexes", format_hexes(captured))}.`)
    }
}

function update_china_status(diff, to_stable = false) {
    if (G.events[events.CHINA_STATUS.id] >= 5) {
        return
    }
    var prev = G.events[events.CHINA_STATUS.id]
    G.events[events.CHINA_STATUS.id] = Math.min(Math.max(prev + diff, 0), 5)

    if (!to_stable && prev > 0 && G.events[events.CHINA_STATUS.id] === 0) {
        G.events[events.CHINA_STATUS.id] = 1
    }
    if (G.events[events.CHINA_STATUS.id] === 5) {
        china_surrender()
    } else if (prev !== G.events[events.CHINA_STATUS.id]) {
        log(`China status changed to ${nations.CHINA.statuses[G.events[events.CHINA_STATUS.id]]}.`)
    }
}

function degrade_india(could_revolt = false) {
    if (G.events[events.INDIA_STATUS.id] < 4) {
        G.events[events.INDIA_STATUS.id] += 1
        log(`India status changed to ${nations.INDIA.statuses[G.events[events.INDIA_STATUS.id]]}.`)
    }
    if (!G.surrender[nations.INDIA.id] && G.events[events.INDIA_STATUS.id] === 4 && could_revolt) {
        L.pw -= nations.INDIA.pw
    }
}

function india_stable() {
    if (G.events[events.INDIA_STATUS.id] === 0) {
        return
    } else if (G.events[events.INDIA_STATUS.id] < 4) {
        log(`India returned to stable.`)
        G.events[events.INDIA_STATUS.id] = 0
    }
}
