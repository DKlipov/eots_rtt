"use strict"

const fs = require("fs")
const sqlite3 = require("better-sqlite3")
// const data = require("./data.js")

/** import common/constants.js */
/** import common/data.js */
/** import common/utils.js */
/** import common/library.js*/
/** import client/utils.js */


// Data mining

const TIE = 2

var D = {}
var player_list = []

function elo_k(n) {
    return 30
}

function elo_ev(a, players) {
    // Generalized formula for multiple players.
    // https://arxiv.org/pdf/2104.05422.pdf
    let sum = 0
    for (let p of players)
        sum += Math.pow(10, p.rating / 400)
    return Math.pow(10, a.rating / 400) / sum
}

function elo_change(a, players, s) {
    return Math.round(elo_k(a.count) * (s - elo_ev(a, players)))
}


function elo_compute(players, G, game_id) {
    let winner = (G.result === "Japan") ? JP : AP
    if (winner < 0) return

    let game_players = []
    for (let p of players) {
        let index = get_player_index(p.user_id)
        let player = player_list[index]
        player.role = p.role
        player.game_id = game_id
        player.games_count++
        game_players.push(player)
    }

    for (let p of game_players) {
        let who = (p.role === "Japan") ? JP : AP
        if (who < 0) continue
        let record = get_player_index(p.user_id)

        let change = elo_change(p, game_players, (who === winner) ? 1 : 0)
        player_list[record].rating += change
    }
}


function get_player_index(id) {
    for (let p = 0; p < player_list.length; p++) {
        if (player_list[p].user_id !== id) continue
        return p
    }

    let player = {}
    player.user_id = id
    player.rating = 1500
    player.games_count = 0

    player_list.push(player)
    return player_list.length - 1
}


function is_digit(c) {
    return (c >= '0') && (c <= '9')
}


function data_mining_run(select_games_of_title, select_players_of_game, description = "ALL GAMES", min_elo = -1, max_elo = 9999) {
    D.report_lines = []
    report_top()

    D.games = 0 // Total games scanned
    D.games_turn_1 = 0 // Total games discarded because they ended before the end of turn 2
    D.final_scoring = 0 // Games that reached final scoring

    D.turn_reached = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] // Times a turn was reached

    D.turn_wins = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]]

    D.resigned = 0
    D.resigned_wins = [0, 0]


    report_break()
    report_break()
    report("<h1>EMPIRE OF THE SUN - STATS</h1>")
    report_break()
    report_header("PARAMETERS")
    report("Description: " + description)
    if (min_elo >= 0) report("Minimum Elo: " + min_elo)
    if (max_elo < 9999) report("Maximum Elo: " + max_elo)
    report("Base Dataset: " + total_dataset + " Ranked Games (filtered by above)")

    let player_checkoff = []
    for (let p = 0; p < player_list.length; p++) {
        player_checkoff[p] = false
    }
    let uniques = 0

    for (var game of select_games_of_title.iterate("empire-of-the-sun")) {
        var G = JSON.parse(game.state)
        let players = select_players_of_game.all(game.game_id)

        let valid = true
        for (let p of players) {
            let index = get_player_index(p.user_id)
            let rating = player_list[index].rating

            if ((min_elo >= 0) && (rating < min_elo) || player_list[index].games_count < 3) valid = false
            if ((max_elo < 9999) && (rating > max_elo) || player_list[index].games_count < 3) valid = false

            if (!valid) break
        }

        if (valid) {
            for (let p of players) {
                let index = get_player_index(p.user_id)
                if (!player_checkoff[index]) {
                    player_checkoff[index]++
                    uniques++
                }
            }

            data_mine(G, G.log)
        }
    }
    report("Filtered Dataset: " + D.games + " Ranked Games")
    report("Total unique players: " + uniques)

    report_break()


    // data_mine_victory()
    // data_mine_length()
    // data_mine_turns()

    report_bottom()
}


function data_mine_length() {
    report_break()
    report_header("LENGTH OF GAME")

    for (let tindex = 0; tindex < data.turns.length; tindex++) {
        let turn = data.turns[tindex]
        let t = turn.id
        if (!turn.war) {
            report(indent(1) + percent(D.turn_reached[t] / D.games) + " reached Turn " + t + " (" + D.turn_reached[t] + ")")
        } else {
            let war = 0
            if (turn.id === "WSS") war = 1
            if (turn.id === "WAS") war = 2
            if (turn.id === "7YW") war = 3
            if (turn.id === "AWI") war = 4
            if (war > 0) {
                report(indent(1) + percent(D.wars[war] / D.games) + " reached " + data.wars[war].name + " (" + D.wars[war] + ")")
            }
        }

        let total = D.turn_wins[tindex][FRANCE] + D.turn_wins[tindex][BRITAIN]
        if (total === 0) total = 1
        for (let who = FRANCE; who <= BRITAIN; who++) {
            report(indent(2) + percent(D.turn_wins[tindex][who] / total) + " " + data.flags[who].adj + " victories")
        }
    }

    let total = 0
    for (let who = FRANCE; who <= BRITAIN; who++) {
        total += D.final_scoring_wins[who] + D.resigned_wins[who] + D.autovictory[who]
    }
    report(indent(1) + percent(D.final_scoring / total) + " reached Final Scoring (" + D.final_scoring + ")")

    total = D.final_scoring_wins[FRANCE] + D.final_scoring_wins[BRITAIN]
    if (total === 0) total = 1
    for (let who = FRANCE; who <= BRITAIN; who++) {
        report(indent(2) + percent(D.final_scoring_wins[who] / total) + " " + data.flags[who].adj + " victories")
    }
}


function data_mine_victory() {
    report_header("DATA SET")
    report(indent(1) + (D.games + D.games_turn_1) + " Total Games Played")
    report(indent(1) + D.games_turn_1 + " Ended before end of turn 1 (data not used)")
    report(indent(1) + D.games + " Lasted until at least end of turn 1 (data used)")
    report_break()
    report_header("VICTORY")

    let total = 0
    for (let who = FRANCE; who <= BRITAIN; who++) {
        total += D.final_scoring_wins[who] + D.resigned_wins[who] + D.autovictory[who]
    }

    for (let who = FRANCE; who <= BRITAIN; who++) {
        report(indent(1) + percent((D.final_scoring_wins[who] + D.resigned_wins[who] + D.autovictory[who]) / total) + " " + data.flags[who].adj + " victories (" + (D.final_scoring_wins[who] + D.resigned_wins[who] + D.autovictory[who]) + ")")
    }

    report_break()
    report(indent(1) + percent(D.autovictories / total) + " Autovictories (" + D.autovictories + ")")
    report(indent(2) + percent(D.vp_autovictories / total) + " Autovictories VP (" + D.vp_autovictories + ", " + percent(D.vp_autovictories / D.autovictories) + " of autovictories)")
    report(indent(2) + percent(D.peace_autovictories / total) + " Autovictories Awards (" + D.peace_autovictories + ", " + percent(D.peace_autovictories / D.autovictories) + " of autovictories)")
    report(indent(2) + percent(D.war_autovictories / total) + " Autovictories Wars (" + D.war_autovictories + ", " + percent(D.war_autovictories / D.autovictories) + " of autovictories)")
    report(indent(1) + percent(D.final_scoring / total) + " Reached Final Scoring (" + D.final_scoring + ")")
    report(indent(1) + percent(D.tie_breaker / total) + " Decided By Tie Breaker (" + D.tie_breaker + ")")
    report(indent(1) + percent(D.final_tie_breaker / total) + " Decided By FINAL Tie Breaker (" + D.final_tie_breaker + ")")
    report(indent(1) + percent(D.resigned / total) + " Opponent Resigned (" + D.resigned + ")")

    for (let who = FRANCE; who <= BRITAIN; who++) {
        report_break()
        total = D.final_scoring_wins[who] + D.resigned_wins[who] + D.autovictory[who]
        report_subheader(data.flags[who].adj.toUpperCase() + " VICTORIES")
        report(indent(1) + percent(D.autovictory[who] / total) + " Autovictories (" + D.autovictory[who] + ")")
        report(indent(2) + percent(D.vp_autovictory[who] / total) + " Autovictories VP (" + D.vp_autovictory[who] + ", " + percent(D.vp_autovictory[who] / D.autovictory[who]) + " of autovictories)")
        report(indent(2) + percent(D.peace_autovictory[who] / total) + " Autovictories Awards (" + D.peace_autovictory[who] + ", " + percent(D.peace_autovictory[who] / D.autovictory[who]) + " of autovictories)")
        report(indent(2) + percent(D.war_autovictory[who] / total) + " Autovictories Wars (" + D.war_autovictory[who] + ", " + percent(D.war_autovictory[who] / D.autovictory[who]) + " of autovictories)")
        report(indent(1) + percent(D.final_scoring_wins[who] / total) + " Reached Final Scoring (" + D.final_scoring_wins[who] + ")")
        report(indent(1) + percent(D.tie_breaker_wins[who] / total) + " Decided By Tie Breaker (" + D.tie_breaker_wins[who] + ")")
        if (who === BRITAIN) {
            report(indent(1) + percent((who === BRITAIN) ? (D.final_tie_breaker / total) : 0) + " Decided By FINAL Tie Breaker (" + ((who === BRITAIN) ? D.final_tie_breaker : 0) + ")")
        }
        report(indent(1) + percent(D.resigned_wins[who] / total) + " Opponent Resigned (" + D.resigned_wins[who] + ")")
    }
}


function data_mine_turns() {
    D.initiative[1][FRANCE] = D.games
    D.initiative[1][BRITAIN] = 0


    report_break()
    report_header("TURNS & INITIATIVE")
    for (let t = 1; t <= 6; t++) {
        report(indent(1) + "Turn " + t + ": ")
        report(indent(2) + "Reached in " + percent(D.turn_reached[t] / D.games) + " of games (" + D.turn_reached[t] + ")")
        let itotal = D.initiative[t][FRANCE] + D.initiative[t][BRITAIN]
        let ftotal = D.first_player[t][FRANCE] + D.first_player[t][BRITAIN]
        report(indent(2) + "Initiative: " + percent(D.initiative[t][FRANCE] / itotal) + " France, " + percent(D.initiative[t][BRITAIN] / itotal) + " Britain")
        report(indent(2) + "First Player: " + percent(D.first_player[t][FRANCE] / ftotal) + " France, " + percent(D.first_player[t][BRITAIN] / ftotal) + " Britain")
        report(indent(2) + "France w/ Initiative: " + percent(D.init_goes_first[t][FRANCE] / (D.init_goes_first[t][FRANCE] + D.init_goes_second[t][FRANCE])) + " Goes First, " + percent(D.init_goes_second[t][FRANCE] / (D.init_goes_first[t][FRANCE] + D.init_goes_second[t][FRANCE])) + " Goes Last")
        if (t !== 1) {
            report(indent(2) + "Britain w/ Initiative: " + percent(D.init_goes_first[t][BRITAIN] / (D.init_goes_first[t][BRITAIN] + D.init_goes_second[t][BRITAIN])) + " Goes First, " + percent(D.init_goes_second[t][BRITAIN] / (D.init_goes_first[t][BRITAIN] + D.init_goes_second[t][BRITAIN])) + " Goes Last")
        }
    }

    let init = 0
    let first = 0
    let go_first = 0
    let go_second = 0
    for (let who = FRANCE; who <= BRITAIN; who++) {
        D.initiative[7][who] = 0
        D.first_player[7][who] = 0
        D.init_goes_first[7][who] = 0
        D.init_goes_second[7][who] = 0
        for (let t = 1; t <= 6; t++) {
            D.initiative[7][who] += D.initiative[t][who]
            D.first_player[7][who] += D.first_player[t][who]
            D.init_goes_first[7][who] += D.init_goes_first[t][who]
            D.init_goes_second[7][who] += D.init_goes_second[t][who]
            init += D.initiative[t][who]
            first += D.first_player[t][who]
            go_first += D.init_goes_first[t][who]
            go_second += D.init_goes_second[t][who]
        }
    }

    report(indent(1) + "Overall")
    report(indent(2) + "Initiative: " + percent(D.initiative[7][FRANCE] / (D.initiative[7][FRANCE] + D.initiative[7][BRITAIN])) + " France, " + percent(D.initiative[7][BRITAIN] / (D.initiative[7][FRANCE] + D.initiative[7][BRITAIN])) + " Britain")
    report(indent(2) + "Go First: " + percent(D.first_player[7][FRANCE] / (D.first_player[7][FRANCE] + D.first_player[7][BRITAIN])) + " France, " + percent(D.first_player[7][BRITAIN] / (D.first_player[7][FRANCE] + D.first_player[7][BRITAIN])) + " Britain")
    report(indent(2) + "Initiative player chose to go first " + percent(go_first / (go_first + go_second)) + " of the time overall.")
}


function percent(v) {
    return Math.round(v * 100) + "%"
}


function data_mine(G, log) {
    let turn = 0
    let turn_index = 0
    let awards = [0, 0, 0, 0]
    let demands
    let first
    let era = 0
    let final_scoring = false
    let war = 0

    let lasted_through_turn_1 = true
    for (let idx = 0; idx < log.length; idx++) {
        let l = log[idx]
    }

    // Throw away (mostly) games that ended before the end of turn 1
    if (!lasted_through_turn_1) {
        D.games_turn_1++
        return
    }

    D.games++

}


var total_dataset = 0

function data_miner(db_path) {
    var db = new sqlite3(db_path)
    var select_games_of_title = db.prepare("select * from games natural join game_state where title_id=?")
    var select_players_of_game = db.prepare("select * from players where game_id=?")

    total_dataset = 0
    for (let game of select_games_of_title.iterate("empire-of-the-sun")) {
        total_dataset++
        let players = select_players_of_game.all(game.game_id)
        let G = JSON.parse(game.state)
        elo_compute(players, G, game.game_id)
    }

    do_data_mining(select_games_of_title, select_players_of_game)
}


function indent(times) {
    let indent_string = ""
    for (let i = 0; i < times; i++) {
        indent_string += "\t"
    }
    return indent_string
}

function report_top() {
    D.report_lines.push("<!doctype html>")
    D.report_lines.push('<meta name="viewport" content="width=device-width, initial-scale=1">')
    D.report_lines.push("<style>")
    D.report_lines.push("p,h1,h2,h3{margin:0;padding:0;white-space:pre;font-size:1em;line-height:1.5em}")
    D.report_lines.push("</style>")
    D.report_lines.push("<body>")
}

function report_bottom() {
    D.report_lines.push("</body>")
}

function report_break() {
    D.report_lines.push("<br/>")
}

function report_header(string) {
    D.report_lines.push("<h2>" + string + "</h2>")
}

function report_subheader(string) {
    D.report_lines.push("<h3>" + string + "</h3>")
}

// THIS IS HOW RUNS WILL BE OUTPUT
function report(string) {
    D.report_lines.push("<p>" + string + "</p>")
}

// THESE ARE THE RUNS THAT WILL GET DONE
function do_data_mining(select_games_of_title, select_players_of_game) {
    data_mining_run(select_games_of_title, select_players_of_game)  // All Games
    fs.writeFileSync("public/empire-of-the-sun/info/stats.html", D.report_lines.join("\n"))

    data_mining_run(select_games_of_title, select_players_of_game, "High Elo", 1515, 9999, true)
    fs.writeFileSync("public/empire-of-the-sun/info/stats_high_elo.html", D.report_lines.join("\n"))

    data_mining_run(select_games_of_title, select_players_of_game, "Low Elo", -1, 1500)
    fs.writeFileSync("public/empire-of-the-sun/info/stats_low_elo.html", D.report_lines.join("\n"))
}

if (process.argv.length !== 3) {
    console.error("usage: node public/empire-of-the-sun/mining.js db")
    process.exit(1)
}

data_miner(process.argv[2])
console.log(player_list.sort((a, b) => a.rating > b.rating ? -1 : 1))

