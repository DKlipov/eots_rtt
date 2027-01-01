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
    if (winner < 0 || (G.turn <= SCENARIO_DATA[G.sid].first_turn + 1) && G.L.message.toLowerCase().includes("resigned")) return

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
        //0 -card played, japan won, 1 - card played allies won, 2 card not played japan won, 3 card not played allies won
        D.card_stats[i] = [0, 0, 0, 0]
    }
    D.surrender = []
    D.surrender_bias = []
    for (var i = 0; i < Object.keys(nations).length; i++) {
        D.surrender[i] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        D.surrender_bias[i] = [0, 0, 0, 0]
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
    report("Elo used just for internal calculations, it could NOT be accessed publicity")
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


function data_mine_victory() {
    report_break()
    report_header("VICTORY")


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
    if (turns.length > 4) {
        report_break()
        report_header("Victory by turn:")
        prepare_chart("victory_by_turn", turns, data_sets, max)
    }
}

function data_mine_surrender() {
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
    if (D.surrender.reduce((a, b) => a + b.reduce((a, b) => a + b, 0), 0)) {
        report_break()
        report_header("NATIONS SURRENDER")
    }

    // var bias = []
    // for (var i = 0; i < cards.length; i++) {
    //     var faction = cards[i].faction
    //     bias.push({
    //         impact: (i === 0) ? 0 :
    //         ),
    //         count: D.card_stats[i][0] + D.card_stats[i][1],
    //         id: i,
    //         name: cards[i].name
    //     })
    // }
    // bias = bias.filter(a => a.impact > 0 || a.impact < 0).sort((a, b) => a.impact > b.impact ? -1 : 1)
    report(`
        <table>
            <tr>
                <th>Nation</th>
                <th>% surrender</th>
                <th>Surrender times</th>
                <th>Surrender favor JP</th>
                <th>Hold favor AP</th>
            </tr>
    `)


    D.surrender.forEach((turns, n) => {
        var count = turns.reduce((a, b) => a + b, 0)
        if (count) {
            var b1 = ((D.surrender_bias[n][JP] / (D.surrender_bias[n][0] + D.surrender_bias[n][1])) - (D.wins[JP] / D.games))
            var b2 = ((D.surrender_bias[n][AP + 2] / (D.surrender_bias[n][2] + D.surrender_bias[n][3])) - (D.wins[AP] / D.games))
            report(`<tr> <td>${nations[Object.keys(nations)[n]].name}</td> <td>${percent(count / D.games)}</td> <td>${count}</td><td>${percent(b1)}</td><td>${percent(b2)}</td></tr>`)
        }

    })
    report(`</table>`)

}

function data_mine_cards() {
    report_break()
    report_header("CARDS BIAS")

    var bias = []
    for (var i = 0; i < cards.length; i++) {
        var faction = cards[i].faction
        bias.push({
            impact: (i === 0) ? 0 : ((D.card_stats[i][faction] / (D.card_stats[i][0] + D.card_stats[i][1])) - (D.wins[faction] / D.games)
            ),
            count: D.card_stats[i][0] + D.card_stats[i][1],
            id: i,
            name: cards[i].name
        })
    }
    bias = bias.filter(a => a.impact > 0 || a.impact < 0).sort((a, b) => a.impact > b.impact ? -1 : 1)
    report(`
        <table>
            <tr>
                <th>Card name</th>
                <th>Impact</th>
                <th>Played times</th>
            </tr>
    `)
    bias.forEach((b, index) => {
        if (b.impact < 0.06 && b.impact > -0.06) {
            return
        }

        report(`<tr> <td>${cards[b.id].name}(${cards[b.id].faction ? "AP" : "JP"})</td> <td>${percent(b.impact)}</td> <td>${b.count}</td></tr>`)
    })
    report(`</table>`)
}


function percent(v) {
    return Math.round(v * 100) + "%"
}

const DUBLICATE_CARDS = []

for (var i = 0; i < cards.length; i++) {
    DUBLICATE_CARDS[i] = i
}

for (var i = 0; i < cards.length; i++) {
    for (var j = 0; j < cards.length; j++) {
        if (i < j && cards[i].name === cards[j].name && cards[i].faction === cards[j].faction && DUBLICATE_CARDS[j] === j) {
            DUBLICATE_CARDS[j] = i
        }
    }
}


function data_mine(G, log) {
    let winner = (G.result === "Japan") ? JP : AP

    if (G.turn <= SCENARIO_DATA[G.sid].first_turn + 1 && G.L.message.toLowerCase().includes("resigned")) {
        return
    }
    var cards_data = []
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
    var surr_set = []
    for (let idx = 0; idx < log.length; idx++) {
        let l = log[idx]
        if (!l || l.length <= 0) {
            continue
        }
        var surrender = l.match(/^([A-Za-z ]+)\s+surrender./)
        var oc_or_ec = l.match(/^#[AJ]C(\d+)/)
        var played_event = l.match(/^Played C(\d+) for event\./)
        // var discarded = l.match(/discarded C(\d+)/)
        // var discarded_2 = l.match(/C(\d+) discarded/)
        if (l.includes("China surrenders")) {
            surrender = ["", "China"]
        } else if (l.toLowerCase().includes("india status changed to revolts")) {
            surrender = ["", "India"]
        }
        if (l.startsWith("@Turn")) {
            const match = l.match(/@Turn\s+(\d+)/);
            const newTurn = match ? parseInt(match[1], 10) : turn
            if (newTurn > turn) {
                turn = newTurn
            }
        } else if (surrender && !surrender[1].includes("Japan")) {
            const name = surrender[1]
            var id = nations[Object.keys(nations).find(k => nations[k].name === name)].id
            D.surrender[id][turn]++
            D.surrender_bias[id][winner]++
            set_add(surr_set, id)
        } else if (oc_or_ec) {
            if (log.length > idx + 2 && (log[idx + 1].match(/Played for \d EC/) || log[idx + 2].match(/Played for \d EC/)
                || log[idx + 1].includes("Played for event") || log[idx + 2].includes("Played for event")))
                set_add(cards_data, DUBLICATE_CARDS[Number((oc_or_ec)[1])])
        } else if (played_event) {
            set_add(cards_data, DUBLICATE_CARDS[Number((played_event)[1])])
        }
    }
    for (var i = 0; i < Object.keys(nations).length; i++) {
        if (!set_has(surr_set, i)) {
            D.surrender_bias[i][winner + 2]++
        }
    }
    for (var i = 0; i < cards.length; i++) {
        var index = set_has(cards_data, i) ? 0 : 2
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
        min-width: 500px;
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
    var elo = 1400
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

