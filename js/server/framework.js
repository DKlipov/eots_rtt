/* FRAMEWORK */

/*
"use strict"
const ROLES = []
const SCENARIOS = []
var G, L, R, V, P = {}
function on_setup(scenario, options) {}
function on_static_view() {}
function on_view() {}
function on_assert() {}
*/


function log(s) {
    if (s === undefined) {
        if (G.log.length > 0 && G.log[G.log.length - 1] !== "")
            G.log.push("")
    } else {
        if (G.offensive && G.offensive.battle && G.offensive.battle.battle_hex) {
            s = `&${G.offensive.attacker === JP ? "J" : "A"}${s}`
        }
        G.log.push(s)
    }
}

function prompt(s) {
    V.prompt = s
}

function button(action, enabled = true) {
    V.actions[action] = !!enabled | 0
}

function action(action, argument) {
    if (!(action in V.actions))
        V.actions[action] = []
    set_add(V.actions[action], argument)
}

function finish(result, message) {
    delete G.redo
    delete G.persisted_undo
    delete G.prepared_undo
    delete G.undo
    G.active = -1
    G.result = ROLES[result] ?? result
    G.L = L = {message}
    log()
    if (!message.endsWith(".")) {
        message = message + "."
    }
    log(message)
}

function call_or_goto(pred, name, env) {
    if (pred)
        call(name, env)
    else
        goto(name, env)
}

function call(name, env) {
    G.L = L = {...env, P: name, I: 0, L: L}
    P[name]?._begin?.()
}

function goto(name, env) {
    P[L.P]?._end?.()
    G.L = L = {...env, P: name, I: 0, L: L.L}
    P[name]?._begin?.()
}

function end(result) {
    P[L.P]?._end?.()
    G.L = L = L.L
    if (result !== undefined)
        L.$ = result
    P[L.P]?._resume?.()
}

exports.roles ??= ROLES

exports.scenarios ??= (typeof SCENARIOS !== "undefined") ? SCENARIOS : ["Standard"]

exports.dont_snap = function (state) {
    return state.redo_count || state.persisted_undo && state.persisted_undo.length
}

exports.setup = function (seed, scenario, options) {
    G = {
        active: null,
        seed,
        log: [],
        undo: [],
    }
    L = null
    R = null
    V = null

    on_setup(scenario, options)
    _run()
    _save()

    return G
}

exports.static_view = function (state) {
    var SV = null
    if (typeof on_static_view === "function") {
        G = state
        L = null
        R = null
        V = null
        _load()
        SV = on_static_view()
        _save()
    }
    return SV
}

exports.view = function (state, role, sherlock) {
    G = state
    L = G.L
    R = role
    V = {
        log: G.log,
        prompt: null,
    }

    if ((Array.isArray(G.active) && G.active.includes(R)) || G.active === R) {
        _load()
        on_view(sherlock)

        V.actions = {}

        try {
            if (P[L.P])
                P[L.P].prompt()
            else
                V.prompt = "TODO: " + L.P
        } catch (x) {
            console.error(x)
            V.prompt = x.toString()
        }

        if (V.actions.undo === undefined)
            button("undo", G.undo?.length > 0)
        if (V.actions.redo === undefined && G.redo && (G.redo.redo_count > G.redo_count || !G.redo_count))
            button("redo")

        _save()
    } else {
        _load()
        on_view(sherlock)
        _save()

        if (G.active === "None") {
            V.prompt = L.message
        } else {
            var inactive = P[L.P]?.inactive
            if (typeof inactive === 'function') {
                inactive = inactive()
            }
            if (inactive) {
                if (Array.isArray(G.active))
                    V.prompt = `Waiting for ${G.active.join(" and ")} to ${inactive}.`
                else
                    V.prompt = `Waiting for ${G.active} to ${inactive}.`
            } else {
                if (Array.isArray(G.active))
                    V.prompt = `Waiting for ${G.active.join(" and ")}.`
                else
                    V.prompt = `Waiting for ${G.active}.`
            }
        }
    }

    return V
}

exports.action = function (state, role, action, argument) {
    G = state
    L = G.L
    R = role
    V = null

    var old_active = G.active

    _load()

    var this_state = P[L.P]
    if (this_state && typeof this_state[action] === "function") {
        var extra = undefined

        if (Array.isArray(argument)) {
            if (CLIENT_SIDE_SUPPLY) {
                var type = argument[1]
                var offset = 2
                if (type & 1) {
                    G.burma_road = argument[offset]
                    offset += 1
                }
                var oos_len = (type >> 1)
                if (oos_len > 0) {
                    oos_len -= 1
                    G.oos = argument.slice(offset, offset + oos_len)
                    offset += oos_len
                }
                if (argument.length > offset)
                    extra = argument.slice(offset)
            } else {
                if (argument.length > 0)
                    extra = argument.slice(1)
            }
            argument = argument[0]
        }
        this_state[action](argument, extra)
        _run()
    } else if (action === "undo" && G.undo.length > 0) {
        pop_undo()
    } else if (action === "redo" && G.redo) {
        pop_redo()
    } else {
        throw new Error("Invalid action: " + action)
    }

    _save()
    var active = G.active
    if (Array.isArray(G.active)) {
        active = G.active.map(r => ROLES.indexOf(r))
    } else {
        active = ROLES.indexOf(G.active)
    }
    if (old_active !== G.active || G.undo && G.undo.some(s => s.active !== active)) {
        clear_undo()
    }


    return G
}

exports.finish = function (state, result, message) {
    G = state
    L = G.L
    R = null
    V = null

    _load()
    finish(result, message)
    _save()

    return G
}

exports.query = function (state, role, q, params) {
    G = state
    L = G.L
    R = role
    V = null

    _load()
    var result = on_query(q, params)
    _save()

    return result
}

exports.assert = function (state) {
    if (typeof on_assert === "function") {
        G = state
        L = G.L
        R = null
        V = null
        _load()
        on_assert()
        _save()
    }
}

function _load() {
    R = ROLES.indexOf(R)
    if (Array.isArray(G.active))
        G.active = G.active.map(r => ROLES.indexOf(r))
    else
        G.active = ROLES.indexOf(G.active)
}

function _save() {
    if (Array.isArray(G.active))
        G.active = G.active.map(r => ROLES[r])
    else
        G.active = ROLES[G.active] ?? "None"
}

function _run() {
    for (var i = 0; i < 1000 && L; ++i) {
        var prog = P[L.P]
        if (typeof prog === "function") {
            prog()
        } else if (Array.isArray(prog)) {
            if (L.I < prog.length) {
                try {
                    prog[L.I++]()
                } catch (err) {
                    err.message += "\n\tat P." + L.P + ":" + L.I
                    throw err
                }
            } else {
                end()
            }
        } else {
            if (G.redo_count && !G.redo) {
                push_redo()
            }
            return // state
        }
    }
    if (L)
        throw new Error("runaway script")
}

function _parse(text) {
    var prog = []

    function lex(s) {
        var words = []
        var p = 0, n = s.length, m

        function lex_flush() {
            if (words.length > 0) {
                command(words)
                words = []
            }
        }

        function lex_newline() {
            while (p < n && s[p] === "\n")
                ++p
            lex_flush()
        }

        function lex_semi() {
            ++p
            lex_flush()
        }

        function lex_comment() {
            while (p < n && s[p] !== "\n")
                ++p
        }

        function lex_word() {
            while (p < n && !" \t\n".includes(s[p]))
                ++p
            words.push(s.substring(m, p))
        }

        function lex_qstring(q) {
            var x = 1
            ++p
            while (p < n && x > 0) {
                if (s[p] === q)
                    --x
                ++p
            }
            if (p >= n && x > 0)
                throw new Error("unterminated string")
            words.push(s.substring(m, p))
        }

        function lex_bstring(a, b) {
            var x = 1
            ++p
            while (p < n && x > 0) {
                if (s[p] === a)
                    ++x
                else if (s[p] === b)
                    --x
                ++p
            }
            if (p >= n && x > 0)
                throw new Error("unterminated string")
            words.push(s.substring(m, p))
        }

        while (p < n) {
            while (s[p] === " " || s[p] === "\t")
                ++p
            if (p >= n) break
            m = p
            if (s[p] === "{") lex_bstring("{", "}")
            else if (s[p] === "[") lex_bstring("[", "]")
            else if (s[p] === "(") lex_bstring("(", ")")
            else if (s[p] === '"') lex_qstring('"')
            else if (s[p] === "\n") lex_newline()
            else if (s[p] === ";") lex_semi()
            else if (s[p] === "#") lex_comment()
            else if (s[p] === "/" && s[p + 1] === "/") lex_comment()
            else if (s[p] === "-" && s[p + 1] === "-") lex_comment()
            else lex_word()
        }

        if (words.length > 0)
            command(words)
    }

    function command(line) {
        var ix_loop, ix1, ix2
        var i, k, start, end, array, body

        switch (line[0]) {
            case "set":
                if (line.length !== 3)
                    throw new Error("invalid set - " + line.join(" "))
                emit(line[1] + " = " + line[2])
                break

            case "incr":
                if (line.length !== 2)
                    throw new Error("invalid incr - " + line.join(" "))
                emit("++(" + line[1] + ")")
                break

            case "decr":
                if (line.length !== 2)
                    throw new Error("invalid decr - " + line.join(" "))
                emit("--(" + line[1] + ")")
                break

            case "eval":
                emit(line.slice(1).join(" "))
                break

            case "log":
                emit("log(" + line.slice(1).join(" ") + ")")
                break

            case "call":
                if (line.length === 3)
                    emit("call(" + quote(line[1]) + ", " + line[2] + ")")
                else if (line.length === 2)
                    emit("call(" + quote(line[1]) + ")")
                else
                    throw new Error("invalid call - " + line.join(" "))
                break

            case "goto":
                if (line.length === 3)
                    emit("goto(" + quote(line[1]) + ", " + line[2] + ")")
                else if (line.length === 2)
                    emit("goto(" + quote(line[1]) + ")")
                else
                    throw new Error("invalid goto - " + line.join(" "))
                break

            case "return":
                if (line.length === 1)
                    emit(`end()`)
                else if (line.length === 2)
                    emit(`end(${line[1]})`)
                else
                    throw new Error("invalid return - " + line.join(" "))
                break

            case "while":
                // while (exp) { block }
                if (line.length !== 3)
                    throw new Error("invalid while - " + line.join(" "))
                ix_loop = emit_jz(line[1])
                block(line[2])
                emit_jump(ix_loop)
                label(ix_loop)
                break

            case "for":
                // for i in (start) to (end) { block }
                if (line.length === 7 && line[2] === "in" && line[4] === "to") {
                    i = line[1]
                    start = line[3]
                    end = line[5]
                    body = line[6]
                    emit(`${i} = ${start}`)
                    ix_loop = prog.length
                    block(body)
                    emit(`if (++(${i}) <= ${end}) L.I = ${ix_loop}`)
                    return
                }
                    // for i in (array) { block }
                // NOTE: array is evaluated repeatedly so should be a constant!
                else if (line.length === 5 && line[2] === "in") {
                    k = line[1]
                    i = k.replace(/^G\./, "L.G_") + "_"
                    array = line[3]
                    body = line[4]
                    emit(`${i} = 0`)
                    ix_loop = emit(`if (${i} < ${array}.length) { ${k} = ${array}[${i}++] } else { delete ${i} ; L.I = % }`)
                    block(body)
                    emit_jump(ix_loop)
                    label(ix_loop)
                } else {
                    throw new Error("invalid for - " + line.join(" "))
                }
                break

            case "if":
                // if (exp) { block}
                // if (exp) { block } else { block }
                // TODO: if (exp) { block } elseif (exp) { block } else { block }
                ix1, ix2
                if (line.length === 3) {
                    ix1 = emit_jz(line[1])
                    block(line[2])
                    label(ix1)
                } else if (line.length === 5 && line[3] === "else") {
                    ix1 = emit_jz(line[1])
                    block(line[2])
                    ix2 = emit_jump()
                    label(ix1)
                    block(line[4])
                    label(ix2)
                } else {
                    throw new Error("invalid if - " + line.join(" "))
                }
                break

            default:
                throw new Error("unknown command - " + line.join(" "))
        }
    }

    function quote(s) {
        if ("{[(`'\"".includes(s[0]))
            return s
        return '"' + s + '"'
    }

    function emit_jz(exp, to = "%") {
        return emit("if (!(" + exp + ")) L.I = " + to)
    }

    function emit_jump(to = "%") {
        return emit("L.I = " + to)
    }

    function emit(s) {
        prog.push(s)
        return prog.length - 1
    }

    function label(ix) {
        prog[ix] = prog[ix].replace("%", prog.length)
    }

    function block(body) {
        if (body[0] !== "{")
            throw new Error("expected block")
        lex(body.slice(1, -1))
    }

    lex(text)

    return prog
}

function script(text) {
    return text
}

(function _compile() {
    var cache = {}
    for (var name in P) {
        if (typeof P[name] === "string") {
            var prog = []
            try {
                for (var inst of _parse(P[name])) {
                    try {
                        prog.push(cache[inst] ??= eval("(function(){" + inst + "})"))
                    } catch (err) {
                        err.message += "\n\tat (" + inst + ")"
                        throw err
                    }
                }
            } catch (err) {
                err.message += "\n\tat P." + name
                throw err
            }
            P[name] = prog
        }
    }
})()

/* LIBRARY */

function clear_undo() {
    if (G.undo) {
        G.undo.length = 0
    }
    if (G.prepared_undo) {
        G.undo = G.prepared_undo
        G.prepared_undo = null
        if (globalThis.RTT_FUZZER) {
            G.undo = []
        }
    }
    if (G.redo && G.redo.changed_control) {
        G.redo = null
        G.redo_count = 0
    } else if (G.redo) {
        G.redo.changed_control = 1
    }
}

function push_undo() {
    if (G.undo) {
        G.undo.push(copy_state())
    }
}

function copy_offensive(original) {
    var copy, k, v
    copy = {}
    for (k in original) {
        v = original[k]
        if (k === "weather_rollback" || k === "draw")
            continue
        if (typeof v === "object" && v !== null)
            v = object_copy(v)
        copy[k] = v
    }
    return copy
}

function copy_state() {
    var copy, k, v
    copy = {}
    for (k in G) {
        v = G[k]
        if (k === "undo")
            continue
        if (k === "supply_cache")
            continue
        if (k === "overstack_cache")
            continue
        else if (k === "redo")
            continue
        else if (k === "persisted_undo")
            continue
        else if (k === "prepared_undo")
            continue
        else if (k === "log")
            v = v.length
        else if (typeof v === "object" && v !== null)
            v = object_copy(v)
        copy[k] = v
    }
    return copy
}

function pop_undo() {
    if (G.undo) {
        var state = G.undo.pop()
        G.log.length = state.log
        restore_state(state)
    }
}

function pop_redo() {
    if (G.redo) {
        delete G.redo.changed_control
        push_undo()
        G.log.length = G.redo.log[0]
        for (var i = 1; i < G.redo.log.length; i++) {
            G.log.push(G.redo.log[i])
        }
        restore_state(G.redo)
        push_redo()
        G.redo.changed_control = 1
    }
}

function restore_state(state) {
    if (state) {
        state.log = G.log
        state.undo = G.undo
        state.redo = G.redo
        state.persisted_undo = G.persisted_undo
        state.prepared_undo = G.prepared_undo
        var supply = 1
        if (state.supply_cache_id === G.supply_cache_id) {
            state.supply_cache = G.supply_cache
            supply = 0
        }
        G = state
        L = G.L
        if (supply && G.supply_mode) {
            check_supplied_hexes(G.supply_mode - 1)
        } else if (supply) {
            check_supply()
        }
    }
}

/*
    How redo works: after prepare_redo() module will prepare snapshot just after next user entry point will be found
    G.redo_count is a flag, when it not set but G.redo present "redo" action will be able. Important - redo snapshot do
    not hold his own undo stack, but push to undo state when redo called (to keep for user option returns to starting point).

    Redo data should be erased after active user changed.
    G.persisted_undo & G.prepared_undo need to keep original undo stack when active user changed even if some opponent actions
    done between, like : 1JP->2JP->3JP->1AP->2AP->4JP->5JP
    At action 5 japan will be able to undo up to JP1, + if he undo to action 1JP-3JP it will able to redo to start of 4JP.
 */

function prepare_redo() {
    if (!G.redo_count) {
        G.redo_count = 0
    }
    G.redo_count++
    G.redo = null
}

function push_redo() {
    G.redo = copy_state()
    if (G.prepared_undo) {
        G.redo.undo = object_copy(G.prepared_undo)
    } else {
        G.redo.undo = object_copy(G.undo)
    }
    G.redo.log = [0]
    if (G.redo.undo.length > 0) {
        G.redo.log[0] = G.redo.undo[0].log
    }
    for (var i = G.redo.log[0]; i < G.log.length; i++) {
        G.redo.log.push(G.log[i])
    }
}

function random(range) {
    // An MLCG using integer arithmetic with doubles.
    // https://www.ams.org/journals/mcom/1999-68-225/S0025-5718-99-00996-5/S0025-5718-99-00996-5.pdf
    // m = 2**35 − 31
    return (G.seed = G.seed * 200105 % 34359738337) % range
}

function random_bigint(range) {
    // Largest MLCG that will fit its state in a double.
    // Uses BigInt for arithmetic, so is an order of magnitude slower.
    // https://www.ams.org/journals/mcom/1999-68-225/S0025-5718-99-00996-5/S0025-5718-99-00996-5.pdf
    // m = 2**53 - 111
    return (G.seed = Number(BigInt(G.seed) * 5667072534355537n % 9007199254740881n)) % range
}

function shuffle(list) {
    // Fisher-Yates shuffle
    var i, j, tmp
    for (i = list.length - 1; i > 0; --i) {
        j = random(i + 1)
        tmp = list[j]
        list[j] = list[i]
        list[i] = tmp
    }
}

function shuffle_bigint(list) {
    // Fisher-Yates shuffle
    var i, j, tmp
    for (i = list.length - 1; i > 0; --i) {
        j = random_bigint(i + 1)
        tmp = list[j]
        list[j] = list[i]
        list[i] = tmp
    }
}
