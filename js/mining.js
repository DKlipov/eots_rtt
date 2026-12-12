"use strict"

const fs = require("fs")
const sqlite3 = require("better-sqlite3")
// const data = require("./data.js")

/** import common/constants.js */
/** import common/data.js */
/** import common/utils.js */
/** import common/library.js*/
/** import common/scenario.js*/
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

const RESIGNED_WON = 0
const ZERO_PW_WON = 1
const BLOCKADE_WON = 2
const DISPLACED_HQ_WON = 3
const INVASION_WON = 4
const A_BOMB_WON = 5
const SCORING_WON = 6
const SURVIVAL_WON = 7

function data_mining_run(select_games_of_title, select_players_of_game, description = "ALL GAMES", min_elo = -1, max_elo = 9999, sid) {
    D.report_lines = []
    report_top()

    D.wins = [0, 0] // Total games scanned
    D.games = 0 // Total games scanned
    D.card_stats = []
    for (var i = 0; i < cards.length; i++) {
        D.card_stats[i] = [0, 0, 0, 0]
    }
    D.surrender = []
    for (var i = 0; i < Object.keys(nations).length; i++) {
        D.surrender[i] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    }
    D.turn_wins = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]]
    D.turn_wins_by_type = [[], []]
    for (var i = 0; i < SURVIVAL_WON + 1; i++) {
        D.turn_wins_by_type[JP][i] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        D.turn_wins_by_type[AP][i] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    }
    D.wins_by_type = [[], []]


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
        if (!sid.includes(G.sid)) continue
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
    report(`Total Win Ratio Japan/Allies ${percent(D.wins[JP] / D.games)} / ${percent(D.wins[AP] / D.games)}`)
    report_break()


    data_mine_victory()
    data_mine_surrender()
    data_mine_cards()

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
    report_header("VICTORY")

    report_break()
    const RESIGNED_WON = 0
    const ZERO_PW_WON = 1
    const BLOCKADE_WON = 2
    const DISPLACED_HQ_WON = 3
    const INVASION_WON = 4
    const A_BOMB_WON = 5
    const SCORING_WON = 6
    const SURVIVAL_WON = 7
    report("Japanese:")
    report(indent(1) + percent(D.wins_by_type[JP][RESIGNED_WON] / D.wins[JP]) + ` Allies resigned (Japan)`)
    if (D.wins_by_type[JP][ZERO_PW_WON])
        report(indent(1) + percent(D.wins_by_type[JP][ZERO_PW_WON] / D.wins[JP]) + ` Treaty negotiations (Japan)`)
    if (D.wins_by_type[JP][DISPLACED_HQ_WON])
        report(indent(1) + percent(D.wins_by_type[JP][DISPLACED_HQ_WON] / D.wins[JP]) + ` All HQ displaced (Japan)`)
    if (D.wins_by_type[JP][SCORING_WON])
        report(indent(1) + percent(D.wins_by_type[JP][SCORING_WON] / D.wins[JP]) + ` Victory points (Japan)`)
    if (D.wins_by_type[JP][SURVIVAL_WON])
        report(indent(1) + percent(D.wins_by_type[JP][SURVIVAL_WON] / D.wins[JP]) + ` Survive up to last turn (Japan)`)
    report("Allied:")
    report(indent(1) + percent(D.wins_by_type[AP][RESIGNED_WON] / D.wins[AP]) + ` Japan resigned (Allies)`)
    if (D.wins_by_type[AP][BLOCKADE_WON])
        report(indent(1) + percent(D.wins_by_type[AP][BLOCKADE_WON] / D.wins[AP]) + ` Blockade mainland (Allies)`)
    if (D.wins_by_type[AP][DISPLACED_HQ_WON])
        report(indent(1) + percent(D.wins_by_type[AP][DISPLACED_HQ_WON] / D.wins[AP]) + ` All HQ displaced (Allies)`)
    if (D.wins_by_type[AP][INVASION_WON])
        report(indent(1) + percent(D.wins_by_type[AP][INVASION_WON] / D.wins[AP]) + ` Capture mainland (Allies)`)
    if (D.wins_by_type[AP][A_BOMB_WON])
        report(indent(1) + percent(D.wins_by_type[AP][A_BOMB_WON] / D.wins[AP]) + ` Strategic bombing campaign (Allies)`)
    if (D.wins_by_type[AP][SCORING_WON])
        report(indent(1) + percent(D.wins_by_type[AP][SCORING_WON] / D.wins[AP]) + ` Victory points (Allies)`)

    var turns = []
    var first_turn = 13
    var last_turn = 1
    D.turn_wins.forEach((arr, index) => {
        if (index < first_turn && (arr[JP] || arr[AP])) {
            first_turn = index
        }
        if (index > last_turn && (arr[JP] || arr[AP])) {
            last_turn = index
        }
    })
    for (var i = first_turn; i <= last_turn; i++) {
        turns.push(`Turn ${i}`)
    }
    var data_sets = [{
        name: `Japan`,
        color: "#E53935",
        values: [],
    }, {
        name: `Allies`,
        color: " #2196F3",
        values: [],
    }]
    var max = 0
    D.turn_wins.forEach((factions, turn) => {
        if (turn >= first_turn && turn <= last_turn) {
            data_sets[JP].values[turn - first_turn] = factions[JP]
            data_sets[AP].values[turn - first_turn] = factions[AP]
            if (factions[JP] > max) {
                max = factions[JP]
            }
            if (factions[AP] > max) {
                max = factions[AP]
            }
        }
    })
    report_header("Victory by turn:")
    prepare_chart("victory_by_turn", turns, data_sets, max)
}

function data_mine_surrender() {
    report_header("NATIONS SURRENDER")

    report_break()

    var turns = []
    var first_turn = 13
    var last_turn = 1
    D.surrender.forEach((arr) => {
        arr.forEach((val, index) => {
            if (val && index < first_turn) {
                first_turn = index
            }
            if (val && index > last_turn) {
                last_turn = index
            }
        })
    })
    if (true) {
        D.surrender.forEach((turns, n) => {
            var count = turns.reduce((a, b) => a + b, 0)
            if (count) {
                report(indent(1) + ` ${nations[Object.keys(nations)[n]].name} surrender: ${percent(count / D.games)}`)
            }

        })
        return
    }
    for (var i = first_turn; i <= last_turn; i++) {
        turns.push(`Turn ${i}`)
    }
    const colors = [
        "#E53935",
        "#1E88E5",
        "#43A047",
        "#FB8C00",
        "#8E24AA",
        "#00A6A6",
        "#FDD835",
        "#D81B60",
        "#795548",
        "#546E7A"
    ];
    var data_sets = []
    var max = 20
    D.surrender.forEach((turns, n) => {
        var count = turns.reduce((a, b) => a + b, 0)
        var l_max = Math.min(...turns)
        if (l_max > max) {
            max = l_max
        }
        if (count) {
            data_sets.push({
                name: nations[Object.keys(nations)[n]].name,
                color: colors[n],
                values: turns.slice(first_turn, last_turn + 1),
            })
        }
    })
    prepare_chart("nations_by_turn", turns, data_sets, max)
}

function data_mine_cards() {
    report_header("CARDS BIAS")

    report_break()
    for (var i = 0; i < D.card_stats.length; i++) {
        for (var j = 0; j < D.card_stats.length; j++) {
            if (i !== j && cards[i].name === cards[j].name && cards[i].faction === cards[j].faction) {
                D.card_stats[i][0] += D.card_stats[j][0]
                D.card_stats[i][1] += D.card_stats[j][1]
                D.card_stats[i][2] += D.card_stats[j][2]
                D.card_stats[i][3] += D.card_stats[j][3]
                D.card_stats[j] = [0, 0, 0, 0]
            }
        }
    }
    var bias = []
    for (var i = 0; i < cards.length; i++) {
        bias.push({
            rate: Math.max(Math.abs(D.card_stats[i][0] - D.card_stats[i][1]), Math.abs(D.card_stats[i][2] - D.card_stats[i][3])),
            id: i
        })
    }

    bias.sort((a, b) => a.rate > b.rate ? -1 : 1)
    bias.forEach(b => {
        if (b.rate / D.games < 0.15) {
            return
        }
        var rate1 = Math.abs(b[0] - b[1])
        var rate2 = Math.abs(b[2] - b[3])
        var favor = ((rate1 > rate2 && b[0] > b[1]) || (rate2 > rate1 && b[2] < b[3])) ? JP : AP
        report(indent(1) + ` Card ${cards[b.id].name}(${cards[b.id].faction ? "AP" : "JP"}) favor ${favor ? "Allies" : "Japan"} at ${percent(b.rate / D.games)}.`)
    })
}


function percent(v) {
    return Math.round(v * 100) + "%"
}


function data_mine(G, log) {
    let winner = (G.result === "Japan") ? JP : AP

    if (G.turn <= SCENARIO_DATA[G.sid].first_turn) {
        return
    }
    var cards = []
    D.games++
    D.wins[winner]++
    D.turn_wins[G.turn][winner]++
    if (!D.wins_by_type[winner].length) {
        D.wins_by_type[winner].length = SURVIVAL_WON
        D.wins_by_type[winner].fill(0)
    }

    if (G.L.message.toLowerCase().includes("resigned") || G.L.message.toLowerCase().includes("timed out")) {
        D.turn_wins_by_type[winner][RESIGNED_WON][G.turn]++
        D.wins_by_type[winner][RESIGNED_WON]++
    } else if (G.L.message.toLowerCase().includes("treaty negotiations")) {
        D.turn_wins_by_type[winner][ZERO_PW_WON][G.turn]++
        D.wins_by_type[winner][ZERO_PW_WON]++
    } else if (G.L.message.toLowerCase().includes("victory by blockade")) {
        D.turn_wins_by_type[winner][BLOCKADE_WON][G.turn]++
        D.wins_by_type[winner][BLOCKADE_WON]++
    } else if (G.L.message.toLowerCase().includes("hq displaced")) {
        D.turn_wins_by_type[winner][DISPLACED_HQ_WON][G.turn]++
        D.wins_by_type[winner][DISPLACED_HQ_WON]++
    } else if (G.L.message.toLowerCase().includes("mainland islands captured")) {
        D.turn_wins_by_type[winner][INVASION_WON][G.turn]++
        D.wins_by_type[winner][INVASION_WON]++
    } else if (G.L.message.toLowerCase().includes("strategic bombing campaign")) {
        D.wins_by_type[winner][A_BOMB_WON]++
    } else if (G.L.message.toLowerCase().includes("did not surrender")) {
        D.wins_by_type[winner][SURVIVAL_WON]++
    } else {
        D.wins_by_type[winner][SCORING_WON]++
    }
    var turn = SCENARIO_DATA[G.sid].first_turn

    for (let idx = 0; idx < log.length; idx++) {
        let l = log[idx]
        var surrender = l.match(/^([A-Za-z]+)\s+surrender\./)
        var oc_or_ec = l.match(/^#[AJ]C(\d+)/)
        var played_event = l.match(/^Played C(\d+) for event\./)
        var discarded = l.match(/discarded C(\d+)/)
        var discarded_2 = l.match(/C(\d+) discarded/)
        if (l.startsWith("@Turn")) {
            const match = l.match(/@Turn\s+(\d+)/);
            const newTurn = match ? parseInt(match[1], 10) : turn
            if (newTurn > turn) {
                turn = newTurn
            }
        } else if (surrender) {
            const name = surrender[1]
            var id = nations[Object.keys(nations).find(k => nations[k].name === name)].id
            D.surrender[id][turn]++
        } else if (oc_or_ec || played_event || discarded || discarded_2) {
            var card = (oc_or_ec ?? played_event ?? discarded ?? discarded_2)[1]
            set_add(cards, Number(card))
        }
    }
    for (var i = 0; i < cards.length; i++) {
        var index = set_has(cards, i) ? 0 : 2
        index += winner
        D.card_stats[i][index]++
    }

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
    D.report_lines.push(`
<style>
body{max-width:80ch;margin:0 auto;padding:20px}
p,h1,h2,h3{margin:0;padding:0;white-space:pre;font-size:1em;line-height:1.5em}
    html {
        font-family: sans-serif;
        background: #f5f6fa;
    }

    .chart-container {
        max-width: 1100px;
        margin: 30px auto;
        padding: 20px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 3px 15px #0001;
    }

    canvas {
        width: 100%;
        height: 450px;
    }
</style>
    `)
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


function prepare_chart(chart_id, labels, data_sets, max) {
    D.report_lines.push(`
<div class="chart-container">
    <canvas id="chart${chart_id}"></canvas>
</div>

<script>




function drawChart${chart_id}() {
    const canvas = document.getElementById("chart${chart_id}");
    const ctx = canvas.getContext("2d");
    const labels = ${JSON.stringify(labels)}

    const datasets = ${JSON.stringify(data_sets)}
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = 450;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const margin = {
        top: 40,
        right: 20,
        bottom: 65,
        left: 50
    };

    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    const maxValue = ${max};
    const groupWidth = chartWidth / labels.length;
    const barWidth = groupWidth * 0.22;
    const gap = 3;

    ctx.clearRect(0, 0, width, height);
    
    ctx.strokeStyle = "#e5e7eb";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#555";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "right";

    for (let i = 0; i <= 6; i++) {
        const value = i * 20;
        const y = margin.top + chartHeight -
                  (value / maxValue) * chartHeight;

        ctx.beginPath();
        ctx.moveTo(margin.left, y);
        ctx.lineTo(width - margin.right, y);
        ctx.stroke();

        ctx.fillText(value, margin.left - 10, y + 4);
    }
    
    datasets.forEach((dataset, seriesIndex) => {
        labels.forEach((label, index) => {
            const x = margin.left +
                index * groupWidth +
                groupWidth / 2 +
                (seriesIndex - 1) * (barWidth + gap) -
                barWidth / 2;

            const barHeight =
                dataset.values[index] / maxValue * chartHeight;

            const y = margin.top + chartHeight - barHeight;

            ctx.fillStyle = dataset.color;

            ctx.fillRect(
                x,
                y,
                barWidth,
                barHeight
            );
            
            ctx.fillStyle = "#333";
            ctx.font = "10px sans-serif";
            ctx.textAlign = "center";

            ctx.fillText(
                dataset.values[index],
                x + barWidth / 2,
                y - 5
            );
        });
    });
    
    ctx.fillStyle = "#333";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";

    labels.forEach((label, index) => {
        const x = margin.left +
            index * groupWidth +
            groupWidth / 2;

        ctx.fillText(
            label,
            x,
            height - margin.bottom + 22
        );
    });
    
    let legendX = margin.left;

    datasets.forEach(dataset => {
        ctx.fillStyle = dataset.color;
        ctx.fillRect(legendX, height - 20, 12, 12);

        ctx.fillStyle = "#333";
        ctx.textAlign = "left";
        ctx.font = "12px sans-serif";
        ctx.fillText(dataset.name, legendX + 17, height - 10);

        legendX += 110;
    });
}

drawChart${chart_id}();

window.addEventListener("resize", drawChart${chart_id});
</script>

`)
}

// THESE ARE THE RUNS THAT WILL GET DONE
function do_data_mining(select_games_of_title, select_players_of_game) {
    var elo = 1515
    data_mining_run(select_games_of_title, select_players_of_game, "Campaign Scenarios", elo, 9999, [FULL_CAMPAIGN_SCENARIO, SHORT_CAMPAIGN_SCENARIO])
    fs.writeFileSync("public/empire-of-the-sun/info/stats/campaign.html", D.report_lines.join("\n"))
    data_mining_run(select_games_of_title, select_players_of_game, "South Pacific", elo, 9999, [SOUTH_PACIFIC_SCENARIO])
    fs.writeFileSync("public/empire-of-the-sun/info/stats/south_pacific.html", D.report_lines.join("\n"))
}

if (process.argv.length !== 3) {
    console.error("usage: node public/empire-of-the-sun/mining.js db")
    process.exit(1)
}

data_miner(process.argv[2])
// console.log(player_list.sort((a, b) => a.rating > b.rating ? -1 : 1))

