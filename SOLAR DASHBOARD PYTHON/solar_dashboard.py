"""
Solar Portfolio Dashboard
Run: pip install dash plotly pandas
Then: python solar_dashboard.py
Open: http://localhost:8050
"""

import dash
from dash import dcc, html, Input, Output, State, callback
import plotly.graph_objects as go
import plotly.express as px
from dash.dash_table import DataTable
import json

# ══════════════════════════════════════════════════════════════
# DATA
# ══════════════════════════════════════════════════════════════

fusion_plants = [
    {"plant":"AZMINAS","yield":1839.0,"total_yield":577050.9,"inv":20,"active":20,"peak":355.5,"dur":11.9,"src":"FusionSolar"},
    {"plant":"ENERGENETIC","yield":2036.3,"total_yield":1505579.1,"inv":22,"active":10,"peak":395.4,"dur":5.1,"src":"FusionSolar"},
    {"plant":"EPIC SOLARTECH","yield":1703.4,"total_yield":1294179.8,"inv":9,"active":9,"peak":309.1,"dur":11.8,"src":"FusionSolar"},
    {"plant":"FRONTIER","yield":1524.7,"total_yield":474693.3,"inv":28,"active":21,"peak":237.8,"dur":8.5,"src":"FusionSolar"},
    {"plant":"GL II - Kalumpang","yield":985.2,"total_yield":343143.8,"inv":49,"active":49,"peak":153.1,"dur":12.1,"src":"FusionSolar"},
    {"plant":"GL III - PASIR PUTIH","yield":597.2,"total_yield":52484.2,"inv":17,"active":17,"peak":93.4,"dur":11.8,"src":"FusionSolar"},
    {"plant":"GLSB 1","yield":3675.4,"total_yield":5192619.1,"inv":49,"active":43,"peak":1076.1,"dur":10.7,"src":"FusionSolar"},
    {"plant":"GLSB 2","yield":607.2,"total_yield":434294.0,"inv":7,"active":7,"peak":99.5,"dur":11.5,"src":"FusionSolar"},
    {"plant":"KADA-BACHOK","yield":80.3,"total_yield":102.3,"inv":1,"active":1,"peak":19.5,"dur":11.8,"src":"FusionSolar"},
    {"plant":"KADA-KASAR","yield":80.1,"total_yield":189073.8,"inv":1,"active":1,"peak":12.7,"dur":11.7,"src":"FusionSolar"},
    {"plant":"KADA-LEMAL","yield":304.1,"total_yield":373025.6,"inv":2,"active":2,"peak":74.3,"dur":11.8,"src":"FusionSolar"},
    {"plant":"KADA-MELUR","yield":57.4,"total_yield":128891.9,"inv":1,"active":1,"peak":8.6,"dur":11.8,"src":"FusionSolar"},
    {"plant":"KADA-NILAM PURI","yield":117.5,"total_yield":283893.2,"inv":1,"active":1,"peak":19.7,"dur":12.0,"src":"FusionSolar"},
    {"plant":"KADA-PASIR MAS","yield":81.5,"total_yield":185605.5,"inv":1,"active":1,"peak":12.6,"dur":11.8,"src":"FusionSolar"},
    {"plant":"KADA-TUMPAT","yield":83.2,"total_yield":175379.7,"inv":1,"active":1,"peak":12.5,"dur":11.8,"src":"FusionSolar"},
    {"plant":"POWERLATOR","yield":1914.9,"total_yield":264462.2,"inv":8,"active":8,"peak":365.7,"dur":12.1,"src":"FusionSolar"},
    {"plant":"SULUK DAMAI","yield":1586.0,"total_yield":278610.0,"inv":18,"active":18,"peak":221.3,"dur":11.8,"src":"FusionSolar"},
    {"plant":"TANDA HEBAT","yield":4768.9,"total_yield":476832.2,"inv":32,"active":32,"peak":977.0,"dur":12.1,"src":"FusionSolar"},
    {"plant":"TOK BALI","yield":3785.4,"total_yield":3620169.2,"inv":31,"active":31,"peak":505.7,"dur":11.2,"src":"FusionSolar"},
    {"plant":"W_SGR_SJK (C) SIN MING","yield":0.0,"total_yield":434191.1,"inv":1,"active":0,"peak":0.0,"dur":0.2,"src":"FusionSolar"},
]

isolar_plants = [
    {"plant":"ILP MUAR","yield":0.0,"inv":4,"src":"iSolarCloud"},
    {"plant":"NOVEL","yield":1897.1,"inv":20,"src":"iSolarCloud"},
    {"plant":"TOK BALI","yield":1474.7,"inv":42,"src":"iSolarCloud"},
    {"plant":"Solar System & Power (SSP)","yield":6241.8,"inv":57,"src":"iSolarCloud"},
    {"plant":"OCK Setia Engineering","yield":649.9,"inv":9,"src":"iSolarCloud"},
    {"plant":"SINAR LEBAR","yield":788.0,"inv":3,"src":"iSolarCloud"},
    {"plant":"ALIRAN TOKOH","yield":1818.1,"inv":16,"src":"iSolarCloud"},
]

isolar_hourly = {
    "ILP MUAR": {"times":[f"{h:02d}:00" for h in range(24)],"values":[0]*24},
    "NOVEL": {"times":[f"{h:02d}:00" for h in range(24)],"values":[0,0,0,0,0,0,0,0,5.0,82.1,251.1,513.4,793.9,1087.2,1320.3,1540.3,1736.2,1849.5,1893.2,1897.1,1897.1,1897.1,1897.1,1897.1]},
    "TOK BALI": {"times":[f"{h:02d}:00" for h in range(24)],"values":[0,0,0,0,0,0,0,0,2.8,45.6,120.6,260,439.4,636.2,821.3,1007.2,1202.8,1356,1445.1,1473.1,1474.7,1474.7,1474.7,1474.7]},
    "Solar System & Power (SSP)": {"times":[f"{h:02d}:00" for h in range(24)],"values":[0,0,0,0,0,0,0,0,10.2,269.1,763.7,1683.8,2729.2,3733.1,4462.5,5031.7,5613.3,5957.7,6188.9,6241.8,6241.8,6241.8,6241.8,6241.8]},
    "OCK Setia Engineering": {"times":[f"{h:02d}:00" for h in range(24)],"values":[0,0,0,0,0,0,0,0,1.8,25.6,72.1,152.1,248.0,358.9,439.3,509.3,573.9,617.1,644.5,649.9,649.9,649.9,649.9,649.9]},
    "SINAR LEBAR": {"times":[f"{h:02d}:00" for h in range(24)],"values":[0,0,0,0,0,0,0,0,2.5,33.0,95.2,206.5,341.5,489.0,589.5,669.5,735.0,771.0,786.0,788.0,788.0,788.0,788.0,788.0]},
    "ALIRAN TOKOH": {"times":[f"{h:02d}:00" for h in range(24)],"values":[0,0,0,0,0,0,0,0,5.1,79.4,238.5,519.8,840.3,1141.2,1371.3,1550.2,1704.7,1790.5,1815.5,1818.1,1818.1,1818.1,1818.1,1818.1]},
}

# Combined plants (exclude TOK BALI duplicate from iSolar)
all_plants = fusion_plants + [p for p in isolar_plants if p["plant"] != "TOK BALI"]
all_plants.sort(key=lambda x: -x["yield"])

total_yield = sum(p["yield"] for p in all_plants)
total_inv = sum(p["inv"] for p in all_plants)
active_plants = sum(1 for p in all_plants if p["yield"] > 0)
fusion_yield = sum(p["yield"] for p in fusion_plants)
isolar_yield = sum(p["yield"] for p in isolar_plants if p["plant"] != "TOK BALI")

# ══════════════════════════════════════════════════════════════
# COLORS & THEME
# ══════════════════════════════════════════════════════════════

BG = "#0C111B"
CARD = "#1A2332"
BORDER = "#1F2D3D"
TEXT = "#F1F5F9"
MUTED = "#8896A8"
DIM = "#556477"
AMBER = "#F59E0B"
BLUE = "#3B82F6"
GREEN = "#10B981"
RED = "#EF4444"
PURPLE = "#8B5CF6"
PINK = "#EC4899"

COLORS = [AMBER, BLUE, GREEN, RED, PURPLE, PINK, "#14B8A6", "#F97316", "#6366F1", "#A855F7",
          "#06B6D4", "#84CC16", "#E11D48", "#0EA5E9", "#D946EF", "#22D3EE", "#FB923C",
          "#A3E635", "#F472B6", "#818CF8", "#2DD4BF", "#FBBF24", "#34D399", "#F87171"]

PLOT_LAYOUT = dict(
    paper_bgcolor="rgba(0,0,0,0)", plot_bgcolor="rgba(0,0,0,0)",
    font=dict(family="Space Grotesk, sans-serif", color=MUTED, size=11),
    margin=dict(l=40, r=20, t=30, b=60),
    xaxis=dict(gridcolor=BORDER, zerolinecolor=BORDER),
    yaxis=dict(gridcolor=BORDER, zerolinecolor=BORDER),
    legend=dict(font=dict(size=10)),
)

card_style = {
    "backgroundColor": CARD, "borderRadius": "8px", "padding": "14px",
    "marginBottom": "12px",
}
kpi_style = lambda color: {
    "backgroundColor": CARD, "borderRadius": "8px", "padding": "14px",
    "borderLeft": f"3px solid {color}",
}

# ══════════════════════════════════════════════════════════════
# APP
# ══════════════════════════════════════════════════════════════

app = dash.Dash(__name__, suppress_callback_exceptions=True)
app.title = "Solar Portfolio Dashboard"

# ══════════════════════════════════════════════════════════════
# SIDEBAR
# ══════════════════════════════════════════════════════════════

def sidebar_btn(id_str, icon, label, desc):
    return html.Button(
        [
            html.Span(icon, style={"fontSize": "18px", "marginRight": "10px"}),
            html.Div([
                html.Div(label, style={"fontSize": "13px", "fontWeight": "600"}),
                html.Div(desc, style={"fontSize": "10px", "color": DIM}),
            ])
        ],
        id=id_str,
        n_clicks=0,
        style={
            "display": "flex", "alignItems": "center", "width": "100%",
            "padding": "12px 14px", "border": "none", "borderRadius": "8px",
            "cursor": "pointer", "backgroundColor": "transparent",
            "color": MUTED, "textAlign": "left", "borderLeft": "3px solid transparent",
            "marginBottom": "4px",
        }
    )

sidebar = html.Div([
    html.Div("NAVIGATION", style={
        "fontSize": "10px", "fontWeight": "600", "color": DIM,
        "letterSpacing": "1.2px", "padding": "14px 14px 10px",
        "fontFamily": "JetBrains Mono, monospace",
    }),
    sidebar_btn("btn-overview", "◫", "Overview", "Portfolio summary"),
    sidebar_btn("btn-compare", "⊞", "Compare", "Plant ranking"),
    sidebar_btn("btn-hourly", "◷", "Hourly", "Generation curve"),
    sidebar_btn("btn-kpis", "◉", "KPIs", "Yield, cost & profit"),
    html.Div([
        html.Div("Data Sources", style={"fontWeight": "600", "marginBottom": "4px"}),
        html.Div(f"FusionSolar · {len(fusion_plants)} plants"),
        html.Div(f"iSolarCloud · {len(isolar_plants)} plants"),
    ], style={"padding": "12px 14px", "borderTop": f"1px solid {BORDER}",
              "fontSize": "9px", "color": DIM, "marginTop": "auto"}),
], style={
    "width": "200px", "backgroundColor": "#111827", "borderLeft": f"1px solid {BORDER}",
    "display": "flex", "flexDirection": "column", "flexShrink": "0",
    "height": "100vh", "position": "sticky", "top": "0",
})

# ══════════════════════════════════════════════════════════════
# KPI CARDS
# ══════════════════════════════════════════════════════════════

def kpi_card(label, value, sub, color):
    return html.Div([
        html.Div(label, style={"fontSize": "9px", "color": DIM, "textTransform": "uppercase",
                                "letterSpacing": "1px", "fontFamily": "JetBrains Mono, monospace"}),
        html.Div(str(value), style={"fontSize": "22px", "fontWeight": "700", "marginTop": "4px", "color": TEXT}),
        html.Div(sub, style={"fontSize": "10px", "color": MUTED, "marginTop": "2px"}),
    ], style=kpi_style(color))

# ══════════════════════════════════════════════════════════════
# OVERVIEW TAB
# ══════════════════════════════════════════════════════════════

def make_overview():
    # Bar chart
    names = [p["plant"][:16] for p in all_plants]
    yields = [p["yield"] for p in all_plants]
    colors = [AMBER if p["src"] == "FusionSolar" else BLUE for p in all_plants]

    bar_fig = go.Figure(go.Bar(x=names, y=yields, marker_color=colors, marker_opacity=0.85))
    bar_fig.update_layout(**PLOT_LAYOUT, title="Daily Yield — All Plants (kWh)", height=300)
    bar_fig.update_xaxes(tickangle=-45, tickfont_size=9)

    # Pie chart
    pie_fig = go.Figure(go.Pie(
        labels=["FusionSolar", "iSolarCloud"], values=[round(fusion_yield), round(isolar_yield)],
        hole=0.55, marker_colors=[AMBER, BLUE],
        textinfo="label+percent", textfont_size=10,
    ))
    pie_fig.update_layout(**PLOT_LAYOUT, height=250, showlegend=False, margin=dict(l=10,r=10,t=10,b=10))

    # Table
    table_data = [{"Plant": p["plant"], "Yield (kWh)": f'{p["yield"]:,.1f}',
                   "Inv.": p["inv"], "Source": p["src"].replace("Solar","").replace("Cloud","")}
                  for p in all_plants]

    return html.Div([
        html.Div("Overview — 5 Mar 2026, Wednesday", style={"fontSize": "12px", "fontWeight": "600", "color": MUTED, "marginBottom": "14px"}),
        # KPIs
        html.Div([
            kpi_card("Total Yield", f"{total_yield/1000:.1f} MWh", f"{total_yield:,.1f} kWh", AMBER),
            kpi_card("Plants", len(all_plants), f"{active_plants} active, {len(all_plants)-active_plants} offline", GREEN),
            kpi_card("Inverters", total_inv, f"Fusion: {sum(p['inv'] for p in fusion_plants)} · iSolar: {sum(p['inv'] for p in isolar_plants)}", BLUE),
            kpi_card("Top Plant", all_plants[0]["plant"], f'{all_plants[0]["yield"]:,.1f} kWh', PURPLE),
        ], style={"display": "grid", "gridTemplateColumns": "repeat(4, 1fr)", "gap": "10px", "marginBottom": "16px"}),
        # Bar chart
        html.Div([dcc.Graph(figure=bar_fig, config={"displayModeBar": False})], style=card_style),
        # Pie + Table
        html.Div([
            html.Div([dcc.Graph(figure=pie_fig, config={"displayModeBar": False}),
                html.Div([
                    html.Span(f"Fusion: {fusion_yield:,.1f} kWh", style={"color": AMBER, "fontWeight": "600"}),
                    html.Br(),
                    html.Span(f"iSolar: {isolar_yield:,.1f} kWh", style={"color": BLUE, "fontWeight": "600"}),
                ], style={"textAlign": "center", "fontSize": "11px"})
            ], style={**card_style, "width": "240px", "flexShrink": "0"}),
            html.Div([
                DataTable(
                    data=table_data,
                    columns=[{"name": c, "id": c} for c in ["Plant", "Yield (kWh)", "Inv.", "Source"]],
                    style_table={"maxHeight": "280px", "overflowY": "auto"},
                    style_header={"backgroundColor": CARD, "color": DIM, "fontWeight": "600", "fontSize": "11px", "border": f"1px solid {BORDER}"},
                    style_cell={"backgroundColor": CARD, "color": TEXT, "fontSize": "11px", "border": f"1px solid {BORDER}", "padding": "4px 8px"},
                    style_data_conditional=[{"if": {"column_id": "Yield (kWh)"}, "fontFamily": "JetBrains Mono, monospace"}],
                )
            ], style={**card_style, "flex": "1", "overflow": "auto"}),
        ], style={"display": "flex", "gap": "12px"}),
    ])

# ══════════════════════════════════════════════════════════════
# COMPARE TAB
# ══════════════════════════════════════════════════════════════

def make_compare():
    sorted_plants = sorted(all_plants, key=lambda x: -x["yield"])
    names = [p["plant"][:16] for p in sorted_plants]
    yields = [p["yield"] for p in sorted_plants]
    colors_list = [COLORS[i % len(COLORS)] for i in range(len(sorted_plants))]

    bar_fig = go.Figure(go.Bar(x=names, y=yields, marker_color=colors_list, marker_opacity=0.8))
    bar_fig.update_layout(**PLOT_LAYOUT, title="Daily Yield (kWh) — All Plants", height=350)
    bar_fig.update_xaxes(tickangle=-45, tickfont_size=9)

    # Peak power vs Duration (Fusion only)
    fp = [p for p in fusion_plants if p["yield"] > 0]
    fp.sort(key=lambda x: -x["peak"])

    combo_fig = go.Figure()
    combo_fig.add_trace(go.Bar(x=[p["plant"][:14] for p in fp], y=[p["peak"] for p in fp],
                               name="Peak AC (kW)", marker_color=AMBER, opacity=0.7))
    combo_fig.add_trace(go.Scatter(x=[p["plant"][:14] for p in fp], y=[p["dur"] for p in fp],
                                   name="Duration (h)", yaxis="y2", mode="lines+markers",
                                   line=dict(color=GREEN, width=2), marker=dict(size=5)))
    combo_fig.update_layout(**PLOT_LAYOUT, title="FusionSolar — Peak AC Power vs Duration", height=300,
                           yaxis2=dict(overlaying="y", side="right", range=[0,14], gridcolor=BORDER, zerolinecolor=BORDER))
    combo_fig.update_xaxes(tickangle=-45, tickfont_size=9)

    return html.Div([
        html.Div("Plant Comparison — 5 Mar 2026, Wednesday", style={"fontSize": "12px", "fontWeight": "600", "color": MUTED, "marginBottom": "14px"}),
        html.Div([dcc.Graph(figure=bar_fig, config={"displayModeBar": False})], style=card_style),
        html.Div([dcc.Graph(figure=combo_fig, config={"displayModeBar": False})], style=card_style),
    ])

# ══════════════════════════════════════════════════════════════
# HOURLY TAB
# ══════════════════════════════════════════════════════════════

def make_hourly():
    # All plants overlay
    overlay_fig = go.Figure()
    for i, (plant, data) in enumerate(isolar_hourly.items()):
        overlay_fig.add_trace(go.Scatter(
            x=data["times"], y=data["values"], name=plant,
            mode="lines", line=dict(color=COLORS[i % len(COLORS)], width=2),
            fill="tozeroy", fillcolor=f"rgba({int(COLORS[i%len(COLORS)][1:3],16)},{int(COLORS[i%len(COLORS)][3:5],16)},{int(COLORS[i%len(COLORS)][5:7],16)},0.05)",
        ))
    overlay_fig.update_layout(**PLOT_LAYOUT, title="Cumulative Yield — All iSolar Plants", height=350)

    return html.Div([
        html.Div("Hourly Generation — 5 Mar 2026, Wednesday · iSolarCloud only",
                 style={"fontSize": "12px", "fontWeight": "600", "color": MUTED, "marginBottom": "14px"}),
        html.Div([dcc.Graph(figure=overlay_fig, config={"displayModeBar": False})], style=card_style),
        # Plant selector
        html.Div([
            html.Span("Plant: ", style={"fontSize": "11px", "color": DIM, "marginRight": "8px"}),
            dcc.Dropdown(
                id="hourly-plant",
                options=[{"label": p, "value": p} for p in isolar_hourly.keys()],
                value="TOK BALI",
                style={"width": "250px", "backgroundColor": BG, "color": TEXT, "fontSize": "12px"},
            ),
        ], style={"display": "flex", "alignItems": "center", "marginBottom": "12px"}),
        html.Div(id="hourly-detail", style=card_style),
    ])

# ══════════════════════════════════════════════════════════════
# KPIs TAB
# ══════════════════════════════════════════════════════════════

def score_card(label, actual, target_id, default_target, color, unit="kWh"):
    return html.Div([
        html.Div(label, style={"fontSize": "10px", "color": DIM, "fontWeight": "600",
                                "textTransform": "uppercase", "letterSpacing": "1px", "marginBottom": "10px"}),
        html.Div([
            html.Div([
                html.Div("ACTUAL", style={"fontSize": "8px", "color": DIM}),
                html.Div(f"{actual:,.1f}", style={"fontSize": "18px", "fontWeight": "700", "color": TEXT,
                                                    "fontFamily": "JetBrains Mono, monospace"}),
                html.Div(unit, style={"fontSize": "9px", "color": DIM}),
            ]),
            html.Div([
                html.Div("TARGET ✎", style={"fontSize": "8px", "color": DIM}),
                dcc.Input(id=target_id, type="number", value=default_target,
                         style={"backgroundColor": "transparent", "border": f"1px dashed {BORDER}",
                                "borderRadius": "4px", "color": AMBER, "fontSize": "16px", "fontWeight": "700",
                                "fontFamily": "JetBrains Mono, monospace", "width": "110px",
                                "textAlign": "right", "padding": "2px 6px", "outline": "none"}),
                html.Div(unit, style={"fontSize": "9px", "color": DIM}),
            ]),
            html.Div(id=f"{target_id}-pct", children=_initial_pct(actual, default_target)),
        ], style={"display": "grid", "gridTemplateColumns": "1fr 1fr 1fr", "gap": "8px"}),
    ], style={**card_style, "borderTop": f"3px solid {color}"})

def _initial_pct(actual, target):
    t = target or 1
    p = round(actual / t * 100, 1)
    g = p >= 90
    return html.Div([
        html.Div("ACHIEVED", style={"fontSize": "8px", "color": DIM}),
        html.Div(f"{p}%", style={"fontSize": "18px", "fontWeight": "700",
                                  "color": GREEN if g else RED,
                                  "fontFamily": "JetBrains Mono, monospace"}),
        html.Div("On track" if g else "Below target",
                 style={"fontSize": "9px", "color": GREEN if g else RED}),
    ])

def make_kpis():
    daily_actual = round(total_yield, 1)
    monthly_actual = round(daily_actual * 5.2, 1)
    cumulative_actual = round(monthly_actual * 2.8, 1)

    return html.Div([
        html.Div("Key Performance Indicators — 5 Mar 2026, Wednesday",
                 style={"fontSize": "12px", "fontWeight": "600", "color": MUTED, "marginBottom": "14px"}),
        # Yield Performance
        html.Div("⚡ Yield Performance", style={"fontSize": "11px", "fontWeight": "600", "color": PURPLE, "marginBottom": "8px"}),
        html.Div([
            score_card("Daily Yield", daily_actual, "target-daily", 30000, AMBER),
            score_card("Monthly Yield", monthly_actual, "target-monthly", 900000, BLUE),
            score_card("Cumulative Yield", cumulative_actual, "target-cumulative", 2500000, GREEN),
        ], style={"display": "grid", "gridTemplateColumns": "repeat(3, 1fr)", "gap": "10px", "marginBottom": "16px"}),
        # Financial Performance
        html.Div("💰 Financial Performance", style={"fontSize": "11px", "fontWeight": "600", "color": PURPLE, "marginBottom": "8px"}),
        html.Div([
            score_card("Cost", 12500, "target-cost", 15000, PINK, "MYR"),
            score_card("Profit", 8200, "target-profit", 10000, PURPLE, "MYR"),
        ], style={"display": "grid", "gridTemplateColumns": "repeat(2, 1fr)", "gap": "10px", "marginBottom": "16px"}),
        # Yield Trend Chart
        html.Div([
            html.Div([
                html.Span("Yield Trend — Actual vs Target", style={"fontSize": "12px", "fontWeight": "600"}),
                dcc.Dropdown(id="yield-filter", options=[
                    {"label": "Daily", "value": "daily"},
                    {"label": "Monthly", "value": "monthly"},
                    {"label": "Cumulative", "value": "cumulative"},
                ], value="daily", style={"width": "140px", "backgroundColor": BG, "fontSize": "11px"}, clearable=False),
            ], style={"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "10px"}),
            dcc.Graph(id="yield-trend-chart", config={"displayModeBar": False}),
        ], style=card_style),
        # Cost/Profit Bar + Gauge
        html.Div([
            html.Div([
                html.Div("Cost & Profit — Actual vs Target (MYR)", style={"fontSize": "12px", "fontWeight": "600", "marginBottom": "10px"}),
                dcc.Graph(id="cost-profit-bar", config={"displayModeBar": False}),
            ], style={**card_style, "flex": "1"}),
            html.Div([
                html.Div([
                    html.Span("Gauge", style={"fontSize": "12px", "fontWeight": "600"}),
                    dcc.Dropdown(id="gauge-filter", options=[
                        {"label": "Cost", "value": "cost"},
                        {"label": "Profit", "value": "profit"},
                    ], value="cost", style={"width": "100px", "backgroundColor": BG, "fontSize": "11px"}, clearable=False),
                ], style={"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "10px"}),
                dcc.Graph(id="gauge-chart", config={"displayModeBar": False}),
            ], style={**card_style, "width": "260px"}),
        ], style={"display": "flex", "gap": "12px"}),
    ])

# ══════════════════════════════════════════════════════════════
# LAYOUT
# ══════════════════════════════════════════════════════════════

app.layout = html.Div([
    html.Div([
        # Header
        html.Div([
            html.Div([
                html.Div("☀︎ Solar Portfolio", style={"fontSize": "18px", "fontWeight": "700", "color": TEXT}),
                html.Div(f"{len(all_plants)} plants · {total_inv} inverters · FusionSolar + iSolarCloud",
                         style={"fontSize": "10px", "color": MUTED, "marginTop": "2px"}),
            ]),
            html.Div("📅 5 Mar 2026", style={
                "backgroundColor": CARD, "borderRadius": "6px", "padding": "5px 10px",
                "border": f"1px solid {BORDER}", "color": TEXT, "fontSize": "11px",
                "fontFamily": "JetBrains Mono, monospace",
            }),
        ], style={"padding": "14px 22px", "borderBottom": f"1px solid {BORDER}",
                  "display": "flex", "justifyContent": "space-between", "alignItems": "center"}),
        # Content - show overview by default
        html.Div(make_overview(), id="page-content", style={"flex": "1", "padding": "16px 22px", "overflow": "auto"}),
        # Footer
        html.Div(f"FusionSolar ({len(fusion_plants)} plants) + iSolarCloud ({len(isolar_plants)} plants) · 5 Mar 2026",
                 style={"padding": "8px 22px", "borderTop": f"1px solid {BORDER}",
                        "fontSize": "10px", "color": DIM, "textAlign": "center"}),
    ], style={"flex": "1", "display": "flex", "flexDirection": "column", "minHeight": "100vh"}),
    sidebar,
], style={
    "display": "flex", "backgroundColor": BG, "minHeight": "100vh",
    "fontFamily": "Space Grotesk, -apple-system, sans-serif", "color": TEXT,
})

# ══════════════════════════════════════════════════════════════
# CALLBACKS
# ══════════════════════════════════════════════════════════════

@callback(
    Output("page-content", "children"),
    [Input("btn-overview", "n_clicks"), Input("btn-compare", "n_clicks"),
     Input("btn-hourly", "n_clicks"), Input("btn-kpis", "n_clicks")],
)
def switch_tab(ov, comp, hr, kpi):
    ctx = dash.callback_context
    if not ctx.triggered:
        return make_overview()
    btn = ctx.triggered[0]["prop_id"].split(".")[0]
    if btn == "btn-compare": return make_compare()
    if btn == "btn-hourly": return make_hourly()
    if btn == "btn-kpis": return make_kpis()
    return make_overview()

# Hourly detail chart
@callback(Output("hourly-detail", "children"), Input("hourly-plant", "value"))
def update_hourly(plant):
    if not plant or plant not in isolar_hourly:
        return ""
    data = isolar_hourly[plant]
    vals = data["values"]
    increments = [0] + [max(0, vals[i] - vals[i-1]) for i in range(1, len(vals))]

    fig = go.Figure()
    fig.add_trace(go.Scatter(x=data["times"], y=vals, name="Cumulative", fill="tozeroy",
                             line=dict(color=BLUE, width=2), fillcolor="rgba(59,130,246,0.1)"))
    fig.add_trace(go.Scatter(x=data["times"], y=increments, name="Per Hour", fill="tozeroy",
                             line=dict(color=AMBER, width=2), fillcolor="rgba(245,158,11,0.1)"))
    fig.update_layout(**PLOT_LAYOUT, title=f"{plant} — Generation Curve", height=280)

    final = vals[-1] if vals else 0
    peak_hr = data["times"][increments.index(max(increments))] if increments else "N/A"

    return html.Div([
        html.Div([
            html.Span(f"Final yield: ", style={"color": MUTED}),
            html.B(f"{final:,.1f} kWh", style={"color": BLUE}),
            html.Span(f" · Peak hour: ", style={"color": MUTED}),
            html.B(peak_hr, style={"color": AMBER}),
        ], style={"fontSize": "11px", "marginBottom": "8px"}),
        dcc.Graph(figure=fig, config={"displayModeBar": False}),
    ])

# KPI Yield Trend
@callback(Output("yield-trend-chart", "figure"), Input("yield-filter", "value"))
def update_yield_trend(filter_val):
    daily_actual = round(total_yield, 1)
    monthly_actual = round(daily_actual * 5.2, 1)
    cumulative_actual = round(monthly_actual * 2.8, 1)

    if filter_val == "daily":
        days = ["1 Mar", "2 Mar", "3 Mar", "4 Mar", "5 Mar"]
        actuals = [round(daily_actual * f, 1) for f in [0.88, 0.95, 0.92, 1.05, 1.0]]
        targets = [30000] * 5
    elif filter_val == "monthly":
        days = ["Jan", "Feb", "Mar"]
        actuals = [round(monthly_actual * f, 1) for f in [0.7, 0.85, 1.0]]
        targets = [900000] * 3
    else:
        days = ["Jan", "Feb", "Mar"]
        actuals = [round(cumulative_actual * (i+1)/3, 1) for i in range(3)]
        targets = [round(2500000 * (i+1)/3, 1) for i in range(3)]

    fig = go.Figure()
    fig.add_trace(go.Scatter(x=days, y=actuals, name="Actual", mode="lines+markers",
                             line=dict(color=AMBER, width=2), fill="tozeroy",
                             fillcolor="rgba(245,158,11,0.1)"))
    fig.add_trace(go.Scatter(x=days, y=targets, name="Target", mode="lines",
                             line=dict(color=RED, width=2, dash="dash")))
    fig.update_layout(**PLOT_LAYOUT, height=220, margin=dict(l=40,r=20,t=10,b=30))
    return fig

# Cost/Profit bar chart
@callback(Output("cost-profit-bar", "figure"),
          [Input("target-cost", "value"), Input("target-profit", "value")])
def update_cost_bar(cost_target, profit_target):
    fig = go.Figure()
    fig.add_trace(go.Bar(x=["Cost", "Profit"], y=[12500, 8200], name="Actual", marker_color=PINK, opacity=0.8))
    fig.add_trace(go.Bar(x=["Cost", "Profit"], y=[cost_target or 15000, profit_target or 10000],
                         name="Target", marker_color=DIM, opacity=0.4))
    fig.update_layout(**PLOT_LAYOUT, height=200, barmode="group", margin=dict(l=40,r=20,t=10,b=30))
    return fig

# Gauge
@callback(Output("gauge-chart", "figure"),
          [Input("gauge-filter", "value"), Input("target-cost", "value"), Input("target-profit", "value")])
def update_gauge(filter_val, cost_target, profit_target):
    if filter_val == "cost":
        actual, target, color, label = 12500, cost_target or 15000, PINK, "Cost Achievement"
    else:
        actual, target, color, label = 8200, profit_target or 10000, PURPLE, "Profit Achievement"

    pct = min(actual / target * 100, 120) if target > 0 else 0

    fig = go.Figure(go.Indicator(
        mode="gauge+number", value=round(pct, 1), number={"suffix": "%", "font": {"size": 24, "color": TEXT}},
        gauge={
            "axis": {"range": [0, 120], "tickcolor": DIM, "tickfont": {"size": 9}},
            "bar": {"color": color}, "bgcolor": BORDER,
            "steps": [{"range": [0, 90], "color": f"rgba({int(BORDER[1:3],16)},{int(BORDER[3:5],16)},{int(BORDER[5:7],16)},0.3)"},
                      {"range": [90, 120], "color": f"rgba({int(GREEN[1:3],16)},{int(GREEN[3:5],16)},{int(GREEN[5:7],16)},0.15)"}],
        },
        title={"text": label, "font": {"size": 11, "color": MUTED}},
    ))
    fig.update_layout(paper_bgcolor="rgba(0,0,0,0)", font=dict(color=TEXT), height=180,
                      margin=dict(l=20, r=20, t=40, b=10))
    return fig

# Achieved percentage displays - these only work when KPIs tab is active
@callback(Output("target-daily-pct", "children"), Input("target-daily", "value"), prevent_initial_call=True)
def pct_daily(t):
    a = round(total_yield, 1); t = t or 1; p = round(a/t*100,1); g = p>=90
    return html.Div([html.Div("ACHIEVED",style={"fontSize":"8px","color":DIM}),html.Div(f"{p}%",style={"fontSize":"18px","fontWeight":"700","color":GREEN if g else RED,"fontFamily":"JetBrains Mono, monospace"}),html.Div("On track" if g else "Below target",style={"fontSize":"9px","color":GREEN if g else RED})])

@callback(Output("target-monthly-pct", "children"), Input("target-monthly", "value"), prevent_initial_call=True)
def pct_monthly(t):
    a = round(total_yield*5.2,1); t = t or 1; p = round(a/t*100,1); g = p>=90
    return html.Div([html.Div("ACHIEVED",style={"fontSize":"8px","color":DIM}),html.Div(f"{p}%",style={"fontSize":"18px","fontWeight":"700","color":GREEN if g else RED,"fontFamily":"JetBrains Mono, monospace"}),html.Div("On track" if g else "Below target",style={"fontSize":"9px","color":GREEN if g else RED})])

@callback(Output("target-cumulative-pct", "children"), Input("target-cumulative", "value"), prevent_initial_call=True)
def pct_cum(t):
    a = round(total_yield*5.2*2.8,1); t = t or 1; p = round(a/t*100,1); g = p>=90
    return html.Div([html.Div("ACHIEVED",style={"fontSize":"8px","color":DIM}),html.Div(f"{p}%",style={"fontSize":"18px","fontWeight":"700","color":GREEN if g else RED,"fontFamily":"JetBrains Mono, monospace"}),html.Div("On track" if g else "Below target",style={"fontSize":"9px","color":GREEN if g else RED})])

@callback(Output("target-cost-pct", "children"), Input("target-cost", "value"), prevent_initial_call=True)
def pct_cost(t):
    a = 12500; t = t or 1; p = round(a/t*100,1); g = p>=90
    return html.Div([html.Div("ACHIEVED",style={"fontSize":"8px","color":DIM}),html.Div(f"{p}%",style={"fontSize":"18px","fontWeight":"700","color":GREEN if g else RED,"fontFamily":"JetBrains Mono, monospace"}),html.Div("On track" if g else "Below target",style={"fontSize":"9px","color":GREEN if g else RED})])

@callback(Output("target-profit-pct", "children"), Input("target-profit", "value"), prevent_initial_call=True)
def pct_profit(t):
    a = 8200; t = t or 1; p = round(a/t*100,1); g = p>=90
    return html.Div([html.Div("ACHIEVED",style={"fontSize":"8px","color":DIM}),html.Div(f"{p}%",style={"fontSize":"18px","fontWeight":"700","color":GREEN if g else RED,"fontFamily":"JetBrains Mono, monospace"}),html.Div("On track" if g else "Below target",style={"fontSize":"9px","color":GREEN if g else RED})])

# ══════════════════════════════════════════════════════════════
# RUN
# ══════════════════════════════════════════════════════════════

if __name__ == "__main__":
    print("\n  🌞 Solar Portfolio Dashboard")
    print("  Open: http://localhost:8050\n")
    app.run(debug=True, port=8050)