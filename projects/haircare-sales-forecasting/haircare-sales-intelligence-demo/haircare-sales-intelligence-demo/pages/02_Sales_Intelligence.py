
# ============================================================
# SALES INTELLIGENCE
# Haircare Sales Intelligence & Forecasting System
# ============================================================

import streamlit as st
import pandas as pd
import plotly.express as px

from src.data_loader import load_sales_data
from src.style import apply_global_style, show_hero_banner

show_hero_banner()
apply_global_style()


# ============================================================
# 1. CUSTOM PAGE STYLING
# ============================================================

st.markdown("""
<style>

/* GLOBAL PAGE */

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

/* GLOBAL SPACING */

[data-testid="stMainBlockContainer"] [data-testid="stVerticalBlock"] {
    gap: 0.65rem;
}

/* HERO BANNER */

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


/* PAGE HEADER */

.sales-page-header {
    background: #FFFCF9;
    border: 1px solid #E9DED5;
    border-left: 5px solid #641B32;
    border-radius: 12px;
    padding: 20px 24px;
    margin: 8px 0 22px 0;
    box-shadow: 0 3px 10px rgba(81, 23, 41, 0.045);
}

.sales-page-title {
    color: #641B32;
    font-size: 27px;
    font-weight: 850;
    letter-spacing: 0.2px;
    line-height: 1.3;
    margin: 0;
}

.sales-page-description {
    color: #947C75;
    font-size: 12.5px;
    font-weight: 600;
    margin-top: 6px;
    line-height: 1.6;
}


/* SECTION HEADINGS */

.section-heading {
    color: #641B32;
    font-size: 19px;
    font-weight: 850;
    margin-top: 12px;
    margin-bottom: 3px;
    line-height: 1.4;
}

.section-description {
    color: #947C75;
    font-size: 12px;
    font-weight: 550;
    line-height: 1.6;
    margin-top: 2px;
    margin-bottom: 10px;
}


/* FILTER PANEL */

.main div[data-testid="stVerticalBlockBorderWrapper"] {
    background: #FFFCF9;
    border: 1px solid #E9DED5;
    border-radius: 12px;
    padding: 10px 14px;
    box-shadow: 0 3px 10px rgba(81, 23, 41, 0.035);
}


/* ============================================================
   KPI CARDS
   EXECUTIVE OVERVIEW STYLE
   ============================================================ */

.kpi-card {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    background: #FFFCF9;
    border: 1px solid #E9DED5;
    border-radius: 12px;

    padding: 20px 20px;
    min-height: 125px;

    box-shadow: 0 3px 10px rgba(81, 23, 41, 0.045);
    box-sizing: border-box;

    transition: all 0.2s ease;
}

.kpi-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 14px rgba(81, 23, 41, 0.08);
    border-color: #D9C5B8;
}

.kpi-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 13px;
}

.kpi-label {
    color: #947C75;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.8px;
    line-height: 1.4;
    text-transform: uppercase;
}

.kpi-accent {
    width: 7px;
    height: 7px;
    min-width: 7px;
    border-radius: 50%;
    background: #C9A36A;
}

.kpi-value {
    color: #641B32;
    font-size: 28px;
    font-weight: 850;
    line-height: 1.2;
    letter-spacing: -0.7px;
    overflow-wrap: anywhere;
}

.kpi-unit {
    color: #947C75;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.8px;
    margin-top: 7px;
    text-transform: uppercase;
}


/* INSIGHT CARDS */

.insight-card {
    background: #FFFCF9;
    border: 1px solid #E9DED5;
    border-left: 4px solid #641B32;
    border-radius: 10px;
    padding: 14px 16px;
    min-height: 135px;
    box-sizing: border-box;
}

.insight-title {
    color: #641B32;
    font-size: 13px;
    font-weight: 900;
    margin-bottom: 7px;
}

.insight-content {
    color: #51413A;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.65;
}


/* STREAMLIT COMPONENTS */

.stTabs [data-baseweb="tab"] {
    font-weight: 800;
}

div[data-testid="stCaptionContainer"] {
    margin-top: 2px;
    margin-bottom: 3px;
}

div[data-testid="stHorizontalBlock"] {
    gap: 1rem;
}


/* BUSINESS INSIGHTS SPACING */

div[data-testid="stHorizontalBlock"]:has(.insight-card) {
    gap: 2.5rem !important;
}


/* PLOTLY */

div[data-testid="stPlotlyChart"] {
    width: 100%;
    max-width: 100%;
    overflow: hidden;
    margin-bottom: 0;
}

div[data-testid="stPlotlyChart"] iframe {
    max-width: 100%;
}


/* EXPANDER */

div[data-testid="stExpander"] {
    border-color: #E9DED5;
    border-radius: 9px;
}

div[data-testid="stExpander"] summary {
    font-weight: 700;
    color: #641B32;
}


/* METRIC */

div[data-testid="stMetricLabel"] {
    font-weight: 800;
    color: #947C75;
}

div[data-testid="stMetricValue"] {
    font-weight: 900;
    color: #641B32;
}


/* RESPONSIVE */

@media (max-width: 768px) {

    .sales-page-header {
        padding: 17px 18px;
    }

    .sales-page-title {
        font-size: 23px;
    }

    .sales-page-description {
        font-size: 11.5px;
    }

    .section-heading {
        font-size: 17px;
    }

    .kpi-card {
        padding: 16px 13px;
        min-height: 112px;
    }

    .kpi-value {
        font-size: 23px;
    }

    .kpi-label {
        font-size: 8.5px;
    }

}

</style>
""", unsafe_allow_html=True)


# ============================================================
# 2. PAGE HEADER
# ============================================================

st.markdown("""
<div class="sales-page-header">
    <div class="sales-page-title">Sales Intelligence</div>
    <div class="sales-page-description">
        Analisis performa penjualan untuk memahami kontribusi
        produk, sub-brand, cabang, dan pelanggan sebagai
        dasar evaluasi aktivitas penjualan.
    </div>
</div>
""", unsafe_allow_html=True)


# ============================================================
# 3. LOAD DATA
# ============================================================

@st.cache_data
def get_data():
    return load_sales_data()


try:
    data = get_data()
    df_penjualan_all = data["df_penjualan"].copy()

except Exception as e:
    st.error(f"Gagal memuat data: {e}")
    st.stop()


df_penjualan_all["Tanggal"] = pd.to_datetime(
    df_penjualan_all["Tanggal"],
    errors="coerce"
)

df_penjualan_all = df_penjualan_all.dropna(
    subset=["Tanggal"]
)

df_penjualan_all["Qty"] = pd.to_numeric(
    df_penjualan_all["Qty"],
    errors="coerce"
).fillna(0)


# ============================================================
# 4. INTERACTIVE SALES FILTERS
# ============================================================

st.markdown(
    '<div class="section-heading">Sales Filters</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="section-description">'
    'Tentukan periode dan karakteristik transaksi '
    'untuk menyesuaikan hasil analisis penjualan.'
    '</div>',
    unsafe_allow_html=True
)

min_date = df_penjualan_all["Tanggal"].min().date()
max_date = df_penjualan_all["Tanggal"].max().date()

with st.container(border=True):

    col_start, col_end, col_subbrand, col_branch = st.columns(
        [1.1, 1.1, 1.3, 1.3],
        gap="medium"
    )

    with col_start:
        start_date = st.date_input(
            "Tanggal Mulai",
            value=min_date,
            min_value=min_date,
            max_value=max_date,
            format="DD/MM/YYYY"
        )

    with col_end:
        end_date = st.date_input(
            "Tanggal Akhir",
            value=max_date,
            min_value=min_date,
            max_value=max_date,
            format="DD/MM/YYYY"
        )

    with col_subbrand:
        subbrand_options = ["Semua"] + sorted(
            df_penjualan_all["Sub Brand"]
            .dropna()
            .astype(str)
            .unique()
            .tolist()
        )

        selected_subbrand = st.selectbox(
            "Sub Brand",
            options=subbrand_options
        )

    with col_branch:
        branch_options = ["Semua"] + sorted(
            df_penjualan_all["Branch"]
            .dropna()
            .astype(str)
            .unique()
            .tolist()
        )

        selected_branch = st.selectbox(
            "Cabang",
            options=branch_options
        )


if start_date > end_date:
    st.warning(
        "Tanggal mulai tidak boleh melebihi tanggal akhir."
    )
    st.stop()


# ============================================================
# 5. APPLY FILTERS
# ============================================================

df_penjualan = df_penjualan_all.copy()

df_penjualan = df_penjualan[
    (df_penjualan["Tanggal"].dt.date >= start_date) &
    (df_penjualan["Tanggal"].dt.date <= end_date)
]

if selected_subbrand != "Semua":
    df_penjualan = df_penjualan[
        df_penjualan["Sub Brand"].astype(str)
        == selected_subbrand
    ]

if selected_branch != "Semua":
    df_penjualan = df_penjualan[
        df_penjualan["Branch"].astype(str)
        == selected_branch
    ]


if df_penjualan.empty:
    st.warning(
        "Tidak ditemukan transaksi penjualan "
        "berdasarkan kombinasi filter yang dipilih."
    )
    st.stop()


# ============================================================
# 6. DAILY SALES DATA
# ============================================================

filtered_daily = (
    df_penjualan
    .groupby("Tanggal")["Qty"]
    .sum()
    .rename("Gross Qty")
)

selected_dates = pd.date_range(
    start=start_date,
    end=end_date,
    freq="D"
)

daily_sales = (
    filtered_daily
    .reindex(selected_dates, fill_value=0)
    .rename_axis("Tanggal")
    .reset_index()
)


# ============================================================
# 7. SALES DATA OVERVIEW
# ============================================================

st.markdown(
    '<div class="section-heading">Sales Data Overview</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="section-description">'
    'Ringkasan indikator utama performa penjualan '
    'berdasarkan filter yang dipilih.'
    '</div>',
    unsafe_allow_html=True
)

total_gross_qty = daily_sales["Gross Qty"].sum()
average_daily_sales = daily_sales["Gross Qty"].mean()
total_products = df_penjualan["Item Code"].nunique()
total_branches = df_penjualan["Branch"].nunique()


# ------------------------------------------------------------
# KPI CARDS
# ------------------------------------------------------------

kpis = [
    ("TOTAL GROSS QTY", f"{total_gross_qty:,.0f}", "UNIT"),
    ("AVG. DAILY SALES", f"{average_daily_sales:,.2f}", "UNIT / DAY"),
    ("TOTAL PRODUCTS", f"{total_products:,}", "PRODUCTS"),
    ("TOTAL BRANCHES", f"{total_branches:,}", "BRANCHES")
]

cols = st.columns(4, gap="medium")

for col, (label, value, unit) in zip(cols, kpis):
    with col:
        st.markdown(
            f"""
            <div class="kpi-card">
                <div class="kpi-top">
                    <div class="kpi-label">{label}</div>
                    <div class="kpi-accent"></div>
                </div>
                <div class="kpi-value">{value}</div>
                <div class="kpi-unit">{unit}</div>
            </div>
            """,
            unsafe_allow_html=True
        )


# ============================================================
# 8. CHART CONFIGURATION
# ============================================================

def style_chart(fig, height=330):

    fig.update_layout(
        autosize=True,
        height=height,
        template="plotly_white",
        paper_bgcolor="#FFFCF9",
        plot_bgcolor="#FFFCF9",

        font=dict(
            family="Segoe UI",
            size=10,
            color="#641B32"
        ),

        margin=dict(
            l=12,
            r=38,
            t=38,
            b=30
        ),

        hoverlabel=dict(
            bgcolor="#FFFCF9",
            bordercolor="#641B32",
            font=dict(
                color="#30251F",
                size=10
            )
        ),

        legend=dict(
            bgcolor="rgba(0,0,0,0)",
            font=dict(
                color="#641B32",
                size=10
            )
        )
    )

    fig.update_xaxes(
        showgrid=False,
        linecolor="#E9DED5",
        title_font=dict(
            color="#641B32",
            size=10
        ),
        tickfont=dict(
            color="#641B32",
            size=9
        )
    )

    fig.update_yaxes(
        showgrid=True,
        gridcolor="#EDE5DD",
        zeroline=False,
        title_font=dict(
            color="#641B32",
            size=10
        ),
        tickfont=dict(
            color="#641B32",
            size=9
        )
    )

    return fig


def show_top_bar_chart(
    dataframe,
    category,
    title,
    x_title,
    height=330
):

    chart_data = dataframe.sort_values(
        "Gross Qty",
        ascending=True
    )

    fig = px.bar(
        chart_data,
        x="Gross Qty",
        y=category,
        orientation="h",
        text="Gross Qty",
        color_discrete_sequence=["#641B32"],
        labels={
            "Gross Qty": x_title,
            category: ""
        }
    )

    fig.update_traces(
        texttemplate="%{text:,.0f}",
        textposition="outside",
        cliponaxis=False,
        width=0.48,

        marker=dict(
            color="#641B32",
            line=dict(
                color="#C9A36A",
                width=0.6
            )
        ),

        hovertemplate=(
            "<b>%{y}</b><br>"
            "Gross Qty: %{x:,.0f} unit"
            "<extra></extra>"
        )
    )

    fig.update_layout(
        title=dict(
            text=title,
            font=dict(
                size=13,
                color="#641B32"
            ),
            y=0.96
        ),

        xaxis=dict(
            title=x_title,
            rangemode="tozero",
            automargin=True
        ),

        yaxis=dict(
            title="",
            automargin=True
        ),

        showlegend=False,
        bargap=0.38
    )

    fig = style_chart(fig, height)

    st.plotly_chart(
        fig,
        use_container_width=True,
        config={
            "displaylogo": False,
            "responsive": True,
            "displayModeBar": False
        }
    )


# ============================================================
# 9. PRODUCT PERFORMANCE ANALYSIS
# ============================================================

st.markdown(
    '<div class="section-heading">'
    'Product Performance Analysis</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="section-description">'
    'Identifikasi produk dengan kontribusi kuantitas '
    'penjualan tertinggi.'
    '</div>',
    unsafe_allow_html=True
)

product_sales = (
    df_penjualan
    .groupby(["Item Code", "Item Name"], as_index=False)
    ["Qty"]
    .sum()
    .rename(columns={"Qty": "Gross Qty"})
    .sort_values("Gross Qty", ascending=False)
)

top_products = product_sales.head(10).copy()

show_top_bar_chart(
    top_products,
    "Item Name",
    "Top 10 Products by Sales Quantity",
    "Gross Qty (Unit)",
    330
)

with st.expander("Lihat Detail Penjualan Produk"):
    st.dataframe(
        top_products.reset_index(drop=True),
        use_container_width=True,
        hide_index=True
    )


# ============================================================
# 10. SUB BRAND PERFORMANCE ANALYSIS
# ============================================================

st.markdown(
    '<div class="section-heading">'
    'Sub Brand Performance Analysis</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="section-description">'
    'Perbandingan kontribusi kuantitas penjualan '
    'pada masing-masing sub-brand.'
    '</div>',
    unsafe_allow_html=True
)

subbrand_sales = (
    df_penjualan
    .groupby("Sub Brand", as_index=False)
    ["Qty"]
    .sum()
    .rename(columns={"Qty": "Gross Qty"})
    .sort_values("Gross Qty", ascending=False)
)

top_subbrands = subbrand_sales.head(10).copy()

show_top_bar_chart(
    top_subbrands,
    "Sub Brand",
    "Top 10 Sub Brands by Sales Quantity",
    "Gross Qty (Unit)",
    320
)

with st.expander("Lihat Detail Penjualan Sub Brand"):
    st.dataframe(
        top_subbrands.reset_index(drop=True),
        use_container_width=True,
        hide_index=True
    )


# ============================================================
# 11. BRANCH PERFORMANCE ANALYSIS
# ============================================================

st.markdown(
    '<div class="section-heading">'
    'Branch Performance Analysis</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="section-description">'
    'Distribusi kuantitas penjualan dan identifikasi '
    'cabang dengan performa tertinggi.'
    '</div>',
    unsafe_allow_html=True
)

branch_sales = (
    df_penjualan
    .groupby("Branch", as_index=False)
    ["Qty"]
    .sum()
    .rename(columns={"Qty": "Gross Qty"})
    .sort_values("Gross Qty", ascending=False)
)

top_branches = branch_sales.head(10).copy()

show_top_bar_chart(
    top_branches,
    "Branch",
    "Top 10 Branches by Sales Quantity",
    "Gross Qty (Unit)",
    320
)

with st.expander("Lihat Detail Penjualan Cabang"):
    st.dataframe(
        top_branches.reset_index(drop=True),
        use_container_width=True,
        hide_index=True
    )


# ============================================================
# 12. CUSTOMER ANALYSIS
# ============================================================

st.markdown(
    '<div class="section-heading">Customer Analysis</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="section-description">'
    'Identifikasi pelanggan berdasarkan total kuantitas '
    'produk yang dibeli.'
    '</div>',
    unsafe_allow_html=True
)

customer_sales = (
    df_penjualan
    .groupby("Customer", as_index=False)
    ["Qty"]
    .sum()
    .rename(columns={"Qty": "Gross Qty"})
    .sort_values("Gross Qty", ascending=False)
)

top_customers = customer_sales.head(10).copy()

show_top_bar_chart(
    top_customers,
    "Customer",
    "Top 10 Customers by Purchase Quantity",
    "Gross Qty (Unit)",
    330
)

with st.expander("Lihat Detail Penjualan Pelanggan"):
    st.dataframe(
        top_customers.reset_index(drop=True),
        use_container_width=True,
        hide_index=True
    )


# ============================================================
# 13. SALES TREND ANALYSIS
# ============================================================

st.markdown(
    '<div class="section-heading">Sales Trend Analysis</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="section-description">'
    'Perkembangan kuantitas penjualan harian '
    'beserta pergerakan rata-rata selama tujuh hari.'
    '</div>',
    unsafe_allow_html=True
)

trend_data = daily_sales.copy()

trend_data["Tanggal"] = pd.to_datetime(
    trend_data["Tanggal"]
)

trend_data = trend_data.sort_values("Tanggal")

trend_data["Moving Average 7 Hari"] = (
    trend_data["Gross Qty"]
    .rolling(window=7, min_periods=1)
    .mean()
)

fig_trend = px.line(
    trend_data,
    x="Tanggal",
    y="Gross Qty",
    labels={
        "Tanggal": "Tanggal",
        "Gross Qty": "Gross Qty (Unit)"
    }
)

fig_trend.update_traces(
    line=dict(
        color="#641B32",
        width=2
    ),
    name="Daily Gross Qty",
    hovertemplate=(
        "<b>%{x|%d %B %Y}</b><br>"
        "Gross Qty: %{y:,.0f} unit"
        "<extra></extra>"
    )
)

fig_trend.add_scatter(
    x=trend_data["Tanggal"],
    y=trend_data["Moving Average 7 Hari"],
    mode="lines",
    name="Moving Average 7 Hari",
    line=dict(
        color="#C9A36A",
        width=2
    ),
    hovertemplate=(
        "Moving Average: %{y:,.2f} unit"
        "<extra></extra>"
    )
)

fig_trend.update_layout(
    hovermode="x unified",

    xaxis=dict(
        title="Tanggal",
        title_font=dict(
            color="#641B32",
            size=10
        ),
        tickfont=dict(
            color="#641B32",
            size=9
        ),
        showgrid=False,
        tickformat="%d %b"
    ),

    yaxis=dict(
        title="Gross Qty (Unit)",
        title_font=dict(
            color="#641B32",
            size=10
        ),
        tickfont=dict(
            color="#641B32",
            size=9
        ),
        rangemode="tozero"
    )
)

fig_trend = style_chart(fig_trend, 340)

st.plotly_chart(
    fig_trend,
    use_container_width=True,
    config={
        "displaylogo": False,
        "responsive": True,
        "displayModeBar": False
    }
)


# ------------------------------------------------------------
# SALES TREND KPI CARDS
# ------------------------------------------------------------

trend_kpis = [
    (
        "AVERAGE DAILY SALES",
        f"{trend_data['Gross Qty'].mean():,.2f}",
        "UNIT / DAY"
    ),
    (
        "HIGHEST DAILY SALES",
        f"{trend_data['Gross Qty'].max():,.0f}",
        "UNIT"
    ),
    (
        "LOWEST DAILY SALES",
        f"{trend_data['Gross Qty'].min():,.0f}",
        "UNIT"
    )
]

trend_cols = st.columns(3, gap="medium")

for col, (label, value, unit) in zip(trend_cols, trend_kpis):
    with col:
        st.markdown(
            f"""
            <div class="kpi-card">
                <div class="kpi-top">
                    <div class="kpi-label">{label}</div>
                    <div class="kpi-accent"></div>
                </div>
                <div class="kpi-value">{value}</div>
                <div class="kpi-unit">{unit}</div>
            </div>
            """,
            unsafe_allow_html=True
        )


# ============================================================
# 14. BUSINESS INSIGHTS
# ============================================================

st.markdown(
    '<div class="section-heading">Business Insights</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="section-description">'
    'Ringkasan temuan deskriptif berdasarkan performa '
    'produk, sub-brand, cabang, pelanggan, dan tren penjualan.'
    '</div>',
    unsafe_allow_html=True
)

if (
    daily_sales.empty
    or trend_data.empty
    or product_sales.empty
    or subbrand_sales.empty
    or branch_sales.empty
    or customer_sales.empty
):
    st.warning(
        "Business Insights belum dapat ditampilkan "
        "karena terdapat data analisis yang kosong."
    )
    st.stop()


total_gross_qty = daily_sales["Gross Qty"].sum()

best_product = product_sales.iloc[0]
best_subbrand = subbrand_sales.iloc[0]
best_branch = branch_sales.iloc[0]
best_customer = customer_sales.iloc[0]


def calculate_contribution(value, total):
    if total > 0:
        return value / total * 100
    return 0


product_contribution = calculate_contribution(
    best_product["Gross Qty"],
    total_gross_qty
)

subbrand_contribution = calculate_contribution(
    best_subbrand["Gross Qty"],
    total_gross_qty
)

branch_contribution = calculate_contribution(
    best_branch["Gross Qty"],
    total_gross_qty
)

customer_contribution = calculate_contribution(
    best_customer["Gross Qty"],
    total_gross_qty
)


# ------------------------------------------------------------
# INSIGHT CARDS - ROW 1
# ------------------------------------------------------------

col1, col2 = st.columns(2, gap="large")

with col1:
    st.markdown(
        f"""
        <div class="insight-card">
            <div class="insight-title">
                01 · Product Performance
            </div>
            <div class="insight-content">
                Produk dengan kuantitas penjualan tertinggi adalah
                <b>{best_product['Item Name']}</b> dengan total
                <b>{best_product['Gross Qty']:,.0f} unit</b>.
                Kontribusinya mencapai
                <b>{product_contribution:.2f}%</b>
                terhadap total Gross Qty.
            </div>
        </div>
        """,
        unsafe_allow_html=True
    )

with col2:
    st.markdown(
        f"""
        <div class="insight-card">
            <div class="insight-title">
                02 · Sub Brand Performance
            </div>
            <div class="insight-content">
                Sub-brand dengan kuantitas penjualan tertinggi adalah
                <b>{best_subbrand['Sub Brand']}</b> dengan total
                <b>{best_subbrand['Gross Qty']:,.0f} unit</b>.
                Kontribusinya mencapai
                <b>{subbrand_contribution:.2f}%</b>
                terhadap total Gross Qty.
            </div>
        </div>
        """,
        unsafe_allow_html=True
    )


# ------------------------------------------------------------
# INSIGHT CARDS - ROW 2
# ------------------------------------------------------------

st.markdown(
    '<div style="height: 35px;"></div>',
    unsafe_allow_html=True
)

col3, col4 = st.columns(2, gap="large")

with col3:
    st.markdown(
        f"""
        <div class="insight-card">
            <div class="insight-title">
                03 · Branch Performance
            </div>
            <div class="insight-content">
                Cabang dengan kuantitas penjualan tertinggi adalah
                <b>{best_branch['Branch']}</b> dengan total
                <b>{best_branch['Gross Qty']:,.0f} unit</b>.
                Kontribusinya mencapai
                <b>{branch_contribution:.2f}%</b>
                terhadap total Gross Qty.
            </div>
        </div>
        """,
        unsafe_allow_html=True
    )

with col4:
    st.markdown(
        f"""
        <div class="insight-card">
            <div class="insight-title">
                04 · Customer Analysis
            </div>
            <div class="insight-content">
                Pelanggan dengan kuantitas pembelian tertinggi adalah
                <b>{best_customer['Customer']}</b> dengan total
                <b>{best_customer['Gross Qty']:,.0f} unit</b>.
                Kontribusinya mencapai
                <b>{customer_contribution:.2f}%</b>
                terhadap total Gross Qty.
            </div>
        </div>
        """,
        unsafe_allow_html=True
    )


# ------------------------------------------------------------
# DAILY SALES INSIGHT
# ------------------------------------------------------------

average_daily_sales = trend_data["Gross Qty"].mean()

highest_daily_sales = trend_data.loc[
    trend_data["Gross Qty"].idxmax()
]

lowest_daily_sales = trend_data.loc[
    trend_data["Gross Qty"].idxmin()
]

st.markdown(
    f"""
    <div class="insight-card" style="margin-top:35px;">
        <div class="insight-title">
            05 · Daily Sales Trend
        </div>
        <div class="insight-content">
            Rata-rata penjualan harian selama periode pengamatan
            mencapai <b>{average_daily_sales:,.2f} unit</b>.
            Penjualan tertinggi tercatat pada
            <b>{highest_daily_sales['Tanggal'].strftime('%d %B %Y')}</b>
            sebanyak <b>{highest_daily_sales['Gross Qty']:,.0f} unit</b>,
            sedangkan penjualan terendah tercatat pada
            <b>{lowest_daily_sales['Tanggal'].strftime('%d %B %Y')}</b>
            sebanyak <b>{lowest_daily_sales['Gross Qty']:,.0f} unit</b>.
        </div>
    </div>
    """,
    unsafe_allow_html=True
)


# ============================================================
# 15. FOOTER
# ============================================================

st.markdown("""
<div style="
    border-top: 1px solid #E9DED5;
    margin-top: 20px;
    padding-top: 10px;
"></div>
""", unsafe_allow_html=True)

st.caption(
    "Sales Intelligence | Haircare Sales Intelligence & "
    "Forecasting System | Academic Data Science Project"
)
