
import html
import textwrap

import streamlit as st
import streamlit.components.v1 as components
import pandas as pd
import plotly.express as px

from src.data_loader import load_sales_data
from src.style import apply_global_style, show_hero_banner


# ============================================================
# 1. GLOBAL THEME
# ============================================================

apply_global_style()

show_hero_banner()


# ============================================================
# 2. HTML RENDER HELPER
# ============================================================

def render_html(content):
    """
    Membersihkan indentasi dan merender HTML
    menggunakan Streamlit HTML renderer.
    """
    st.html(
        textwrap.dedent(content).strip()
    )


# ============================================================
# 3. EXECUTIVE OVERVIEW CUSTOM CSS
# ============================================================

render_html("""
<style>

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

:root {
    --primary: #641B32;
    --background: #F7F4F0;
    --card: #FFFCF9;
    --accent: #C9A36A;
    --border: #E9DED5;
    --secondary: #947C75;
    --text: #40332F;
}

/* ========================================================
   GLOBAL PAGE
   ======================================================== */

.stApp,
.stApp p,
.stApp label,
.stApp button,
.stApp input {
    font-family: 'Inter', 'Segoe UI', sans-serif;
}

.main .block-container {
    max-width: 1440px;
    padding: 1rem 30px 1.1rem;
}

/* Mengurangi jarak bawaan antarblok Streamlit */
[data-testid="stMainBlockContainer"] [data-testid="stVerticalBlock"] {
    gap: 0.65rem;
}

/* ========================================================
   HERO BANNER
   ======================================================== */

[data-testid="stImage"] {
    margin-bottom: 10px;
}

[data-testid="stImage"] img {
    width: 100%;
    height: 265px;
    object-fit: cover;
    object-position: center;
    border-radius: 14px;
    display: block;
}

/* ========================================================
   EXECUTIVE HEADER
   ======================================================== */

.executive-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    min-height: 140px;
    padding: 20px 24px;
    margin-bottom: 12px;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 14px;
    box-shadow: 0 2px 9px rgba(50, 35, 30, 0.035);
    box-sizing: border-box;
}

.executive-header-content {
    flex: 1;
    min-width: 0;
}

.executive-eyebrow {
    color: var(--accent);
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1.6px;
    margin-bottom: 6px;
}

.executive-title {
    color: var(--primary);
    font-size: 35px;
    font-weight: 800;
    letter-spacing: -1.1px;
    line-height: 1.2;
    margin: 0 0 6px;
}

.executive-description {
    color: var(--secondary);
    font-size: 13px;
    line-height: 1.55;
    margin: 0;
}

.report-period-card {
    width: 215px;
    min-width: 190px;
    padding: 13px 16px;
    background: #F7F0E8;
    border: 1px solid var(--border);
    border-radius: 11px;
    box-sizing: border-box;
}

.report-period-label {
    color: var(--secondary);
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 1.2px;
    margin-bottom: 6px;
}

.report-period-value {
    color: var(--primary);
    font-size: 13px;
    font-weight: 750;
    line-height: 1.5;
}

/* ========================================================
   SECTION HEADINGS
   ======================================================== */

.section-heading {
    color: var(--primary);
    font-size: 17px;
    font-weight: 800;
    letter-spacing: -0.4px;
    line-height: 1.35;
    margin: 0 0 3px;
}

.section-description {
    color: var(--secondary);
    font-size: 11.5px;
    line-height: 1.5;
    margin: 0 0 8px;
}

.section-block {
    margin-top: 17px;
    margin-bottom: 0;
}

/* ========================================================
   CHART CONTAINER
   ======================================================== */

[data-testid="stPlotlyChart"] {
    background: transparent;
}

/* ========================================================
   FOOTER
   ======================================================== */

.overview-footer-divider {
    height: 1px;
    background: var(--border);
    margin: 15px 0 10px;
}

.overview-footer {
    color: #856D69;
    font-size: 9px;
    font-weight: 650;
    letter-spacing: 0.7px;
    line-height: 1.6;
    text-align: center;
    padding: 0 0 3px;
}

/* ========================================================
   TABLET
   ======================================================== */

@media (max-width: 900px) {

    .main .block-container {
        padding-left: 24px;
        padding-right: 24px;
    }

    [data-testid="stImage"] img {
        height: 225px;
    }

    .executive-header {
        gap: 18px;
        padding: 19px 20px;
    }

    .executive-title {
        font-size: 31px;
    }

    .report-period-card {
        width: 195px;
        min-width: 175px;
    }
}

/* ========================================================
   MOBILE
   ======================================================== */

@media (max-width: 640px) {

    .main .block-container {
        padding: 0.8rem 14px 1rem;
    }

    [data-testid="stImage"] img {
        height: 175px;
        border-radius: 11px;
    }

    .executive-header {
        flex-direction: column;
        align-items: stretch;
        gap: 14px;
        padding: 17px;
        min-height: auto;
    }

    .executive-title {
        font-size: 27px;
    }

    .executive-description {
        font-size: 12px;
    }

    .report-period-card {
        width: 100%;
        min-width: 0;
    }

    .section-heading {
        font-size: 16px;
    }

    .section-description {
        font-size: 11px;
    }
}

@media (max-width: 380px) {

    .executive-title {
        font-size: 24px;
    }

    .section-description {
        font-size: 10.5px;
    }
}

</style>
""")


# ============================================================
# 4. LOAD DATASET
# ============================================================

@st.cache_data
def get_data():
    return load_sales_data()


try:

    data = get_data()

    df_transaksi = data["df_transaksi"]
    df_penjualan = data["df_penjualan"]
    df_retur = data["df_retur"]
    daily_sales = data["daily_sales"]

except Exception as e:

    st.error(f"Gagal memuat dataset: {e}")
    st.stop()


# ============================================================
# 5. KPI CALCULATION
# ============================================================

total_gross_qty = daily_sales["Gross Qty"].sum()

total_invoice_penjualan = (
    df_penjualan["Sales Invoice"].nunique()
)

total_invoice_retur = (
    df_retur["Sales Invoice"].nunique()
)

total_produk = df_penjualan["Item Code"].nunique()

total_cabang = df_penjualan["Branch"].nunique()

total_customer = df_penjualan["Customer"].nunique()


# ============================================================
# 6. EXECUTIVE HEADER
# ============================================================

tanggal_awal = daily_sales["Tanggal"].min()
tanggal_akhir = daily_sales["Tanggal"].max()

periode_laporan = (
    f"{tanggal_awal.strftime('%d %b %Y')} – "
    f"{tanggal_akhir.strftime('%d %b %Y')}"
)

render_html(f"""
<div class="executive-header">

    <div class="executive-header-content">

        <div class="executive-eyebrow">
            BUSINESS PERFORMANCE OVERVIEW
        </div>

        <div class="executive-title">
            Executive Overview
        </div>

        <p class="executive-description">
            Ringkasan kinerja penjualan produk perawatan rambut
            Haircare Retail Demo.
        </p>

    </div>

    <div class="report-period-card">

        <div class="report-period-label">
            REPORTING PERIOD
        </div>

        <div class="report-period-value">
            {html.escape(periode_laporan)}
        </div>

    </div>

</div>
""")


# ============================================================
# 7. KEY PERFORMANCE INDICATORS
# ============================================================

render_html("""
<div class="section-heading">
    Key Performance Indicators
</div>

<div class="section-description">
    Indikator utama untuk memberikan gambaran umum aktivitas penjualan.
</div>
""")


kpi_items = [
    {
        "label": "Total Gross Qty",
        "value": f"{total_gross_qty:,.0f}",
        "unit": "UNIT",
        "icon": "▥"
    },
    {
        "label": "Invoice Penjualan",
        "value": f"{total_invoice_penjualan:,.0f}",
        "unit": "INVOICE",
        "icon": "▤"
    },
    {
        "label": "Invoice Retur",
        "value": f"{total_invoice_retur:,.0f}",
        "unit": "INVOICE",
        "icon": "↩"
    },
    {
        "label": "Jumlah Produk",
        "value": f"{total_produk:,.0f}",
        "unit": "PRODUK",
        "icon": "◇"
    },
    {
        "label": "Jumlah Cabang",
        "value": f"{total_cabang:,.0f}",
        "unit": "CABANG",
        "icon": "⌖"
    },
    {
        "label": "Jumlah Customer",
        "value": f"{total_customer:,.0f}",
        "unit": "CUSTOMER",
        "icon": "♙"
    }
]


# ============================================================
# 8. KPI CARDS HTML
# ============================================================

kpi_html = """
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">

<style>

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 3px 2px 5px;
    font-family: 'Inter', 'Segoe UI', sans-serif;
    background: transparent;
}

.kpi-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 13px;
}

.kpi-card {
    position: relative;
    min-width: 0;
    height: 120px;
    padding: 15px 17px;
    background: #FFFCF9;
    border: 1px solid #E9DED5;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(50, 35, 30, 0.035);
    overflow: hidden;
    transition: all 0.2s ease;
}

.kpi-card::before {
    content: "";
    position: absolute;
    left: 0;
    top: 12px;
    bottom: 12px;
    width: 3px;
    background: #641B32;
    border-radius: 0 3px 3px 0;
}

.kpi-card:hover {
    transform: translateY(-2px);
    border-color: #D8C6BA;
    box-shadow: 0 5px 13px rgba(50, 35, 30, 0.07);
}

.kpi-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 12px;
}

.kpi-label {
    color: #947C75;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.2px;
}

.kpi-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    flex-shrink: 0;
    border-radius: 8px;
    background: #F3ECE4;
    color: #641B32;
    font-size: 15px;
    font-weight: 600;
}

.kpi-value {
    color: #641B32;
    font-size: 29px;
    font-weight: 800;
    letter-spacing: -0.8px;
    line-height: 1.2;
    white-space: nowrap;
}

.kpi-unit {
    color: #947C75;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.45px;
    margin-left: 4px;
}

@media (max-width: 750px) {

    .kpi-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

}

@media (max-width: 450px) {

    .kpi-grid {
        grid-template-columns: 1fr;
    }

    .kpi-card {
        height: 112px;
    }

}

</style>
</head>

<body>

<div class="kpi-grid">
"""


for item in kpi_items:

    kpi_html += f"""
    <div class="kpi-card">

        <div class="kpi-header">

            <div class="kpi-label">
                {html.escape(item["label"])}
            </div>

            <div class="kpi-icon">
                {html.escape(item["icon"])}
            </div>

        </div>

        <div>
            <span class="kpi-value">
                {html.escape(item["value"])}
            </span>

            <span class="kpi-unit">
                {html.escape(item["unit"])}
            </span>
        </div>

    </div>
    """


kpi_html += """
</div>

</body>
</html>
"""


# ============================================================
# 9. DISPLAY KPI CARDS
# ============================================================

components.html(
    kpi_html,
    height=265,
    scrolling=False
)



# ============================================================
# 10. SALES TREND (DAILY, WEEKLY, MONTHLY)
# ============================================================

render_html("""
<div class="section-block">

    <div class="section-heading">
        Sales Trend
    </div>

    <div class="section-description">
        Perkembangan jumlah produk terjual berdasarkan periode waktu.
    </div>

</div>
""")


# ============================================================
# 10.1 PERIOD SELECTION
# ============================================================

period_option = st.segmented_control(
    "Sales Trend Period",
    options=["Daily", "Weekly", "Monthly"],
    default="Daily",
    key="sales_trend_period",
    label_visibility="collapsed"
)


# ============================================================
# 10.2 PREPARE SALES DATA
# ============================================================

daily_sales_chart = (
    daily_sales
    .sort_values("Tanggal")
    .copy()
)

daily_sales_chart["Tanggal"] = pd.to_datetime(
    daily_sales_chart["Tanggal"]
)


# ============================================================
# 10.3 DAILY AGGREGATION
# ============================================================

if period_option == "Daily":

    trend_data = daily_sales_chart.copy()

    trend_data["Periode"] = (
        trend_data["Tanggal"].dt.strftime("%d %b")
    )

    chart_description = (
        "Perkembangan jumlah produk terjual setiap hari "
        "berdasarkan Gross Qty."
    )

    hover_format = "%d %B %Y"


# ============================================================
# 10.4 WEEKLY AGGREGATION
# ============================================================

elif period_option == "Weekly":

    trend_data = (
        daily_sales_chart
        .set_index("Tanggal")["Gross Qty"]
        .resample("W-SUN")
        .sum()
        .reset_index()
    )

    trend_data["Periode"] = trend_data["Tanggal"].apply(
        lambda date: (
            f"{(date - pd.Timedelta(days=6)).strftime('%d %b')}"
            f" – {date.strftime('%d %b')}"
        )
    )

    chart_description = (
        "Perkembangan jumlah produk terjual setiap minggu "
        "berdasarkan akumulasi Gross Qty."
    )

    hover_format = "%d %B %Y"


# ============================================================
# 10.5 MONTHLY AGGREGATION
# ============================================================

else:

    trend_data = (
        daily_sales_chart
        .set_index("Tanggal")["Gross Qty"]
        .resample("MS")
        .sum()
        .reset_index()
    )

    trend_data["Periode"] = (
        trend_data["Tanggal"].dt.strftime("%B %Y")
    )

    chart_description = (
        "Perkembangan jumlah produk terjual setiap bulan "
        "berdasarkan akumulasi Gross Qty."
    )

    hover_format = "%B %Y"


# ============================================================
# 10.6 DYNAMIC DESCRIPTION
# ============================================================

render_html(f"""
<div class="section-description">
    {html.escape(chart_description)}
</div>
""")


# ============================================================
# 10.7 SALES TREND CHART
# ============================================================

fig = px.area(
    trend_data,
    x="Periode",
    y="Gross Qty",
    custom_data=["Tanggal"],
    labels={
        "Periode": "Periode",
        "Gross Qty": "Jumlah Produk Terjual"
    }
)


fig.update_traces(
    line=dict(
        color="#641B32",
        width=2.5
    ),
    fillcolor="rgba(100, 27, 50, 0.10)",
    hovertemplate=(
        "<b>%{x}</b><br>"
        "Gross Qty: %{y:,.0f} unit"
        "<extra></extra>"
    )
)


fig.update_layout(
    template="plotly_white",
    title=None,
    height=320,
    margin=dict(
        l=15,
        r=15,
        t=12,
        b=12
    ),
    paper_bgcolor="#FFFCF9",
    plot_bgcolor="#FFFCF9",
    font=dict(
        family="Inter, Segoe UI, sans-serif",
        color="#40332F",
        size=11
    ),
    xaxis=dict(
        type="category",
        categoryorder="array",
        categoryarray=trend_data["Periode"].tolist(),
        showgrid=False,
        title=None,
        linecolor="#E9DED5",
        tickfont=dict(
            color="#947C75",
            size=10
        ),
        automargin=True
    ),
    yaxis=dict(
        title="Gross Qty (Unit)",
        title_font=dict(
            color="#947C75",
            size=11
        ),
        gridcolor="#F0E9E3",
        gridwidth=1,
        zeroline=False,
        rangemode="tozero",
        tickfont=dict(
            color="#947C75",
            size=10
        ),
        automargin=True
    ),
    hovermode="x unified",
    hoverlabel=dict(
        bgcolor="#FFFCF9",
        bordercolor="#641B32",
        font=dict(
            color="#40332F",
            size=11
        )
    )
)


# ============================================================
# 10.8 DISPLAY CHART
# ============================================================

with st.container(border=True):

    st.plotly_chart(
        fig,
        use_container_width=True,
        config={
            "displaylogo": False,
            "responsive": True
        }
    )




# ============================================================
# 12. DATASET SUMMARY
# ============================================================

render_html("""
<div class="section-block">

    <div class="section-heading">
        Dataset Summary
    </div>

    <div class="section-description">
        Ringkasan cakupan periode pengamatan dan struktur data transaksi.
    </div>

</div>
""")


tanggal_awal_summary = (
    daily_sales["Tanggal"].min().strftime("%d %B %Y")
)

tanggal_akhir_summary = (
    daily_sales["Tanggal"].max().strftime("%d %B %Y")
)

jumlah_observasi = f"{len(daily_sales):,} hari"

total_baris = f"{len(df_transaksi):,}"
baris_penjualan = f"{len(df_penjualan):,}"
baris_retur = f"{len(df_retur):,}"


dataset_items = [
    {
        "title": "Informasi Periode Data",
        "icon": "▦",
        "rows": [
            ("Tanggal Awal", tanggal_awal_summary),
            ("Tanggal Akhir", tanggal_akhir_summary),
            ("Jumlah Observasi", jumlah_observasi)
        ]
    },
    {
        "title": "Informasi Transaksi",
        "icon": "▤",
        "rows": [
            ("Total Baris Transaksi", total_baris),
            ("Transaksi Penjualan", baris_penjualan),
            ("Transaksi Retur", baris_retur)
        ]
    }
]


# ============================================================
# 13. DATASET SUMMARY HTML
# ============================================================

dataset_html = """
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">

<style>

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 3px 2px 5px;
    background: transparent;
    font-family: 'Inter', 'Segoe UI', sans-serif;
}

.dataset-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
}

.dataset-card {
    min-width: 0;
    height: 168px;
    padding: 17px 19px;
    background: #FFFCF9;
    border: 1px solid #E9DED5;
    border-radius: 13px;
    box-shadow: 0 2px 8px rgba(50, 35, 30, 0.03);
}

.dataset-card-heading {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #641B32;
    font-size: 13px;
    font-weight: 750;
    margin-bottom: 10px;
}

.dataset-card-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: #F3ECE4;
    color: #641B32;
    font-size: 16px;
    flex-shrink: 0;
}

.dataset-divider {
    height: 1px;
    background: #E9DED5;
    margin-bottom: 7px;
}

.dataset-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 6px 0;
}

.dataset-label {
    color: #947C75;
    font-size: 11px;
    font-weight: 500;
}

.dataset-value {
    color: #641B32;
    font-size: 11px;
    font-weight: 750;
    text-align: right;
    overflow-wrap: anywhere;
}

@media (max-width: 520px) {

    .dataset-grid {
        grid-template-columns: 1fr;
    }

    .dataset-card {
        height: 168px;
    }

}

</style>
</head>

<body>

<div class="dataset-grid">
"""


for card in dataset_items:

    dataset_html += f"""
    <div class="dataset-card">

        <div class="dataset-card-heading">

            <div class="dataset-card-icon">
                {html.escape(card["icon"])}
            </div>

            <div>
                {html.escape(card["title"])}
            </div>

        </div>

        <div class="dataset-divider"></div>
    """


    for label, value in card["rows"]:

        dataset_html += f"""
        <div class="dataset-row">

            <div class="dataset-label">
                {html.escape(label)}
            </div>

            <div class="dataset-value">
                {html.escape(value)}
            </div>

        </div>
        """


    dataset_html += """
    </div>
    """


dataset_html += """
</div>

</body>
</html>
"""


components.html(
    dataset_html,
    height=185,
    scrolling=False
)


# ============================================================
# 14. FOOTER
# ============================================================

render_html("""
<div class="overview-footer-divider"></div>

<div class="overview-footer">
    HAIRCARE SALES INTELLIGENCE & FORECASTING SYSTEM
    &nbsp; | &nbsp;
    ACADEMIC DATA SCIENCE PROJECT
    &nbsp; | &nbsp;
    2026
</div>
""")
