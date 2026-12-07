/* EVENTS */

cards[find_card(JP, 14)].on_update = function (faction) {
    for_each_unit_on_map((u, piece) => {
        if (piece.faction === JP && is_cv_unit(piece)) {
            populate_generic("unit", u, "marker mod white mod_p2")
        }
    })
}

cards[find_card(JP, 46)].on_update = function (faction) {
    for_each_unit_on_map((u, piece) => {
        if (piece.faction === AP && is_cv_unit(piece)) {
            populate_generic("unit", u, "marker mod white mod_p2")
        }
    })
}

cards[MATADOR].on_update = function (faction) {
    for_each_unit_on_map((u, piece) => {
        if (piece.faction === AP && piece.class==="air") {
            populate_generic("unit", u, "marker mod white mod_p2")
        }
    })
}

cards[find_card(JP, 17)].on_update = function () {
    for_each_unit_on_map((u, piece) => {
        if (piece.faction === JP && (piece.type === "ca" || piece.type === "cl" || piece.type === "apd")) {
            populate_generic("unit", u, "marker mod white mod_p2")
        }
    })
}

cards[find_card(JP, 25)].on_update = function () {
    for_each_unit_on_map((u, piece) => {
        if (piece.faction === AP && is_cv_unit(piece) && is_us_unit(piece)) {
            populate_generic("unit", u, "marker mod white mod_m2")
        }
    })
}

cards[find_card(JP, 29)].on_update = function (faction) {
    for_each_unit_on_map((u, piece) => {
        if (piece.faction === JP && is_cv_unit(piece)) {
            populate_generic("unit", u, "marker mod white mod_p2")
        }
    })
}

cards[find_card(JP, 47)].on_update = function (faction) {
    for_each_unit_on_map((u, piece) => {
        if (piece.faction === JP && piece.type === "ca") {
            populate_generic("unit", u, "marker mod white mod_p2")
        }
    })
}

cards[find_card(JP, 83)].on_update = function (faction) {
    for_each_unit_on_map((u, piece) => {
        if (piece.faction === JP && (piece.type === "ca" || piece.type === "cl" || piece.type === "apd")) {
            populate_generic("unit", u, "marker mod white mod_p2")
        }
    })
}

cards[find_card(AP, 25)].on_update = function (faction) {
    for_each_unit_on_map((u, piece) => {
        if (is_us_unit(piece) && piece.class === "ground") {
            populate_generic("unit", u, "marker mod white mod_m1")
        }
    })
}

cards[find_card(AP, 36)].on_update = function (faction) {
    for_each_unit_on_map((u, piece) => {
        if (is_us_unit(piece) && piece.type === "ca") {
            populate_generic("unit", u, "marker mod white mod_p2")
        }
    })
}

cards[find_card(AP, 55)].on_update = function (faction) {
    for_each_unit_on_map((u, piece) => {
        if (piece.faction === JP && is_cv_unit(piece)) {
            populate_generic("unit", u, "marker mod white mod_m2")
        }
    })
}