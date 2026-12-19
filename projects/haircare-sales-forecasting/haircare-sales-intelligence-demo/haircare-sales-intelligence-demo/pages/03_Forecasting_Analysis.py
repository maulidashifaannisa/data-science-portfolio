
# ============================================================
# FORECASTING ANALYSIS
# Haircare Sales Intelligence & Forecasting System
# ============================================================

import streamlit as st
import pandas as pd
import plotly.express as px
from pathlib import Path

from src.style import apply_global_style, show_hero_banner


show_hero_banner()
apply_global_style()


# ============================================================
# 1. CUSTOM PAGE STYLING
# ============================================================

st.markdown("""
<style>

/* GLOBAL SPACING */

.block-container {
    padding-top: 1.5rem;
    padding-bottom: 1.5rem;
    max-width: 100%;
}

div[data-testid="stVerticalBlock"] {
    gap: 0.75rem;
}

div[data-testid="stHorizontalBlock"] {
    gap: 1.4rem;
}


/* PAGE HEADER */

.forecast-page-header {
    background: #FFFCF9;
    border: 1px solid #E9DED5;
    border-left: 5px solid #641B32;
    border-radius: 12px;
    padding: 19px 22px;
    margin: 8px 0 16px 0;
}

.forecast-page-title {
    color: #641B32;
    font-size: 28px;
    font-weight: 900;
    letter-spacing: 0.5px;
    margin: 0;
}

.forecast-page-description {
    color: #705B55;
    font-size: 13px;
    font-weight: 600;
    margin-top: 5px;
    line-height: 1.5;
}


/* SECTION HEADINGS */

.section-heading {
    color: #641B32;
    font-size: 20px;
    font-weight: 850;
    margin-top: 10px;
    margin-bottom: 3px;
    line-height: 1.4;
}

.section-description {
    color: #806D63;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.5;
    margin-top: 2px;
    margin-bottom: 8px;
}


/* KPI CARDS */

.kpi-card {
    background: #FFFCF9;
    border: 1px solid #E9DED5;
    border-radius: 12px;
    padding: 18px 17px;
    min-height: 125px;
    box-shadow: 0 2px 9px rgba(70, 35, 35, 0.04);
    transition: all 0.2s ease;
    box-sizing: border-box;
}

.kpi-card:hover {
    border-color: #C9A36A;
    box-shadow: 0 4px 13px rgba(70, 35, 35, 0.08);
    transform: translateY(-2px);
}

.kpi-label {
    color: #806D63;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.8px;
    margin-bottom: 12px;
    text-transform: uppercase;
}

.kpi-value {
    color: #641B32;
    font-size: 27px;
    font-weight: 900;
    line-height: 1.2;
    letter-spacing: -0.5px;
}

.kpi-unit {
    color: #947C75;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.8px;
    margin-top: 8px;
}


/* INFORMATION CARDS */

.info-card {
    background: #FFFCF9;
    border: 1px solid #E9DED5;
    border-radius: 12px;
    padding: 17px 19px;
    min-height: 125px;
    box-shadow: 0 2px 9px rgba(70, 35, 35, 0.04);
    box-sizing: border-box;
}

.info-card-title {
    color: #641B32;
    font-size: 15px;
    font-weight: 850;
    margin-bottom: 9px;
}

.info-card-content {
    color: #51413A;
    font-size: 12px;
    font-weight: 500;
    line-height: 1.65;
}


/* MODEL CARDS */

.model-card {
    background: #FFFCF9;
    border: 1px solid #E9DED5;
    border-left: 4px solid #641B32;
    border-radius: 12px;
    padding: 18px 20px;
    min-height: 155px;
    box-shadow: 0 2px 9px rgba(70, 35, 35, 0.04);
    box-sizing: border-box;
}

.model-card-title {
    color: #641B32;
    font-size: 16px;
    font-weight: 850;
    margin-bottom: 10px;
}

.model-card-content {
    color: #51413A;
    font-size: 12px;
    font-weight: 500;
    line-height: 1.7;
}


/* RESULT CARD */

.result-card {
    background: #FFFCF9;
    border: 1px solid #E9DED5;
    border-left: 5px solid #641B32;
    border-radius: 12px;
    padding: 20px 22px;
    box-shadow: 0 2px 10px rgba(70, 35, 35, 0.05);
}

.result-title {
    color: #641B32;
    font-size: 24px;
    font-weight: 900;
    margin-bottom: 10px;
}

.result-content {
    color: #51413A;
    font-size: 12px;
    font-weight: 500;
    line-height: 1.8;
}


/* DATE HIGHLIGHT */

.date-card {
    background: #FFFCF9;
    border: 1px solid #E9DED5;
    border-radius: 12px;
    padding: 18px 20px;
    min-height: 115px;
    box-shadow: 0 2px 9px rgba(70, 35, 35, 0.04);
    box-sizing: border-box;
}

.date-card-title {
    color: #806D63;
    font-size: 11px;
    font-weight: 800;
    margin-bottom: 9px;
    letter-spacing: 0.5px;
}

.date-card-value {
    color: #641B32;
    font-size: 19px;
    font-weight: 900;
    margin-bottom: 6px;
}

.date-card-description {
    color: #78665D;
    font-size: 12px;
    font-weight: 500;
}


/* EVALUATION TABLE */

.evaluation-table-wrapper {
    width: 100%;
    overflow-x: auto;
    border: 1px solid #E9DED5;
    border-radius: 12px;
    box-shadow: 0 2px 9px rgba(70, 35, 35, 0.04);
    margin-top: 8px;
}

.evaluation-table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    font-family: "Segoe UI", sans-serif;
    font-size: 13px;
}

.evaluation-table th {
    padding: 14px 18px;
    text-align: center;
    color: #FFFCF9;
    font-weight: 800;
    background: #641B32;
    border: none;
}

.evaluation-table th:first-child {
    text-align: left;
    width: 30%;
}

.evaluation-table th:nth-child(2) {
    background: #754052;
}

.evaluation-table th:nth-child(3) {
    background: #947344;
}

.evaluation-table td {
    padding: 14px 18px;
    text-align: center;
    font-weight: 700;
    border-bottom: 1px solid #E9DED5;
}

.evaluation-table td:first-child {
    text-align: left;
    font-weight: 800;
    color: #641B32;
    background: #F5EEE8;
}

.evaluation-table td:nth-child(2) {
    background: #FFFCF9;
    color: #641B32;
}

.evaluation-table td:nth-child(3) {
    background: #FAF6EF;
    color: #684A22;
}

.evaluation-table tr:last-child td {
    border-bottom: none;
}

.evaluation-table tr:hover td {
    filter: brightness(0.98);
}


/* CHARTS */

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
    border: 1px solid #E9DED5;
    border-radius: 10px;
}

div[data-testid="stExpander"] summary {
    font-weight: 700;
    color: #641B32;
}


/* CAPTION */

div[data-testid="stCaptionContainer"] {
    margin-top: 3px;
    margin-bottom: 3px;
    color: #947C75;
}


/* ALERT */

div[data-testid="stAlert"] {
    border-radius: 10px;
}


/* FOOTER */

.forecast-footer {
    border-top: 1px solid #E9DED5;
    margin-top: 20px;
    padding-top: 10px;
}


/* RESPONSIVE */

@media (max-width: 768px) {

    .forecast-page-header {
        padding: 16px 17px;
    }

    .forecast-page-title {
        font-size: 23px;
    }

    .forecast-page-description {
        font-size: 12px;
    }

    .section-heading {
        font-size: 18px;
    }

    .kpi-card {
        padding: 15px 13px;
        min-height: 110px;
    }

    .kpi-value {
        font-size: 22px;
    }

    .model-card {
        padding: 15px;
        min-height: auto;
    }

    .result-card {
        padding: 17px;
    }

    .result-title {
        font-size: 21px;
    }

    .date-card {
        padding: 15px;
    }

    .evaluation-table {
        font-size: 11px;
    }

    .evaluation-table th,
    .evaluation-table td {
        padding: 11px 12px;
    }
}

</style>
""", unsafe_allow_html=True)


# ============================================================
# 2. HELPER FUNCTIONS
# ============================================================

def format_tanggal(tanggal):

    nama_bulan = {
        1: "Januari",
        2: "Februari",
        3: "Maret",
        4: "April",
        5: "Mei",
        6: "Juni",
        7: "Juli",
        8: "Agustus",
        9: "September",
        10: "Oktober",
        11: "November",
        12: "Desember"
    }

    tanggal = pd.Timestamp(tanggal)

    return (
        f"{tanggal.day} "
        f"{nama_bulan[tanggal.month]} "
        f"{tanggal.year}"
    )


def format_angka(nilai):

    return (
        f"{nilai:,.2f}"
        .replace(",", "X")
        .replace(".", ",")
        .replace("X", ".")
    )


def format_bulat(nilai):

    return (
        f"{nilai:,.0f}"
        .replace(",", ".")
    )


# ------------------------------------------------------------
# KPI CARDS
# ------------------------------------------------------------

def show_kpi_cards(kpis, columns=4):

    cols = st.columns(columns, gap="large")

    for col, (label, value, unit) in zip(cols, kpis):

        with col:

            st.markdown(
                f"""
                <div class="kpi-card">
                    <div class="kpi-label">{label}</div>
                    <div class="kpi-value">{value}</div>
                    <div class="kpi-unit">{unit}</div>
                </div>
                """,
                unsafe_allow_html=True
            )


# ------------------------------------------------------------
# CHART STYLING
# ------------------------------------------------------------

def style_chart(fig, height=340):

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
            l=15,
            r=25,
            t=45,
            b=35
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


# ------------------------------------------------------------
# MODEL EVALUATION TABLE
# ------------------------------------------------------------

def create_evaluation_table(
    mae_arima,
    rmse_arima,
    wape_arima,
    mae_xgb,
    rmse_xgb,
    wape_xgb
):

    rows = [
        ("MAE", mae_arima, mae_xgb),
        ("RMSE", rmse_arima, rmse_xgb),
        ("WAPE (%)", wape_arima, wape_xgb)
    ]

    table_rows = ""

    for metric, arima, xgb in rows:

        table_rows += f"""
            <tr>
                <td>{metric}</td>
                <td>{format_angka(arima)}</td>
                <td>{format_angka(xgb)}</td>
            </tr>
        """

    table_html = f"""
    <div class="evaluation-table-wrapper">
        <table class="evaluation-table">
            <thead>
                <tr>
                    <th>Metrik Evaluasi</th>
                    <th>ARIMA (1,0,1)</th>
                    <th>XGBoost</th>
                </tr>
            </thead>

            <tbody>
                {table_rows}
            </tbody>
        </table>
    </div>
    """

    st.html(table_html)


# ============================================================
# 3. LOAD DATA
# ============================================================

BASE_DIR = Path(__file__).resolve().parent.parent
PROCESSED_DIR = BASE_DIR / "data" / "processed"

try:

    hasil_perbandingan = pd.read_csv(
        PROCESSED_DIR / "hasil_perbandingan_model.csv"
    )

    forecast_30_hari = pd.read_csv(
        PROCESSED_DIR / "forecast_30_hari.csv"
    )

except Exception as e:

    st.error(f"Gagal memuat data forecasting: {e}")
    st.stop()


required_comparison_columns = [
    "Tanggal",
    "Aktual",
    "Prediksi_ARIMA",
    "Prediksi_XGBoost"
]

required_forecast_columns = [
    "Tanggal",
    "Prediksi_Gross_Qty_Bulat"
]


if not all(
    col in hasil_perbandingan.columns
    for col in required_comparison_columns
):

    st.error(
        "Kolom pada hasil_perbandingan_model.csv "
        "tidak sesuai dengan kebutuhan analisis."
    )
    st.stop()


if not all(
    col in forecast_30_hari.columns
    for col in required_forecast_columns
):

    st.error(
        "Kolom pada forecast_30_hari.csv "
        "tidak sesuai dengan kebutuhan analisis."
    )
    st.stop()


hasil_perbandingan["Tanggal"] = pd.to_datetime(
    hasil_perbandingan["Tanggal"],
    errors="coerce"
)

forecast_30_hari["Tanggal"] = pd.to_datetime(
    forecast_30_hari["Tanggal"],
    errors="coerce"
)

hasil_perbandingan = hasil_perbandingan.dropna(
    subset=["Tanggal"]
)

forecast_30_hari = forecast_30_hari.dropna(
    subset=["Tanggal", "Prediksi_Gross_Qty_Bulat"]
)

kolom_forecast = "Prediksi_Gross_Qty_Bulat"


if hasil_perbandingan.empty or forecast_30_hari.empty:

    st.warning("Data forecasting belum tersedia.")
    st.stop()


# ============================================================
# 4. PAGE HEADER
# ============================================================

st.markdown("""
<div class="forecast-page-header">
    <div class="forecast-page-title">
        Forecasting Analysis
    </div>
    <div class="forecast-page-description">
        Analisis dan peramalan penjualan produk perawatan rambut
        menggunakan metode ARIMA dan XGBoost untuk mendukung
        pengambilan keputusan bisnis.
    </div>
</div>
""", unsafe_allow_html=True)


# ============================================================
# 5. DATA OVERVIEW
# ============================================================

st.markdown(
    '<div class="section-heading">Data Overview</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="section-description">'
    'Gambaran periode pengamatan dan pembagian data '
    'yang digunakan dalam proses pemodelan.'
    '</div>',
    unsafe_allow_html=True
)

overview_kpis = [
    ("OBSERVATION PERIOD", "122", "DAYS"),
    ("TRAINING DATA", "97", "DAYS"),
    ("TESTING DATA", "25", "DAYS")
]

show_kpi_cards(overview_kpis, columns=3)


# ============================================================
# 6. FORECASTING METHODS
# ============================================================

st.markdown(
    '<div class="section-heading">Forecasting Methods</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="section-description">'
    'Dua pendekatan peramalan digunakan untuk membandingkan '
    'kemampuan model dalam memprediksi kuantitas penjualan.'
    '</div>',
    unsafe_allow_html=True
)

col1, col2 = st.columns(2)

with col1:

    st.markdown("""
    <div class="model-card">
        <div class="model-card-title">
            ARIMA (1,0,1)
        </div>
        <div class="model-card-content">
            ARIMA merupakan metode statistik deret waktu
            yang memodelkan pola penjualan berdasarkan
            nilai historis dan komponen autoregressive
            serta moving average.
        </div>
    </div>
    """, unsafe_allow_html=True)


with col2:

    st.markdown("""
    <div class="model-card">
        <div class="model-card-title">
            XGBoost
        </div>
        <div class="model-card-content">
            XGBoost merupakan metode machine learning
            berbasis gradient boosting yang memanfaatkan
            fitur historis penjualan dan karakteristik
            waktu untuk menghasilkan prediksi.
        </div>
    </div>
    """, unsafe_allow_html=True)


# ============================================================
# 7. PREDICTION PERFORMANCE COMPARISON
# ============================================================

st.markdown(
    '<div class="section-heading">'
    'Prediction Performance Comparison</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="section-description">'
    'Perbandingan data aktual dengan hasil prediksi ARIMA '
    'dan XGBoost pada periode pengujian.'
    '</div>',
    unsafe_allow_html=True
)

fig_comparison = px.line(
    hasil_perbandingan,
    x="Tanggal",
    y=[
        "Aktual",
        "Prediksi_ARIMA",
        "Prediksi_XGBoost"
    ],
    color_discrete_map={
        "Aktual": "#30251F",
        "Prediksi_ARIMA": "#9B4056",
        "Prediksi_XGBoost": "#C9A36A"
    },
    labels={
        "Tanggal": "Tanggal",
        "value": "Gross Qty",
        "variable": "Keterangan"
    }
)

fig_comparison.update_traces(
    line=dict(width=2.3)
)

fig_comparison.update_layout(
    title=dict(
        text="Actual vs Predicted Sales",
        font=dict(
            size=13,
            color="#641B32"
        )
    ),
    hovermode="x unified"
)

fig_comparison = style_chart(
    fig_comparison,
    height=350
)

st.plotly_chart(
    fig_comparison,
    use_container_width=True,
    config={
        "displaylogo": False,
        "responsive": True,
        "displayModeBar": False
    }
)


# ============================================================
# 8. MODEL EVALUATION
# ============================================================

st.markdown(
    '<div class="section-heading">Model Evaluation</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="section-description">'
    'Evaluasi dilakukan untuk mengukur tingkat kesalahan '
    'prediksi masing-masing model menggunakan data pengujian.'
    '</div>',
    unsafe_allow_html=True
)


# EVALUASI ARIMA

error_arima = (
    hasil_perbandingan["Aktual"]
    - hasil_perbandingan["Prediksi_ARIMA"]
)

mae_arima = error_arima.abs().mean()

rmse_arima = (
    error_arima.pow(2).mean()
) ** 0.5

wape_arima = (
    error_arima.abs().sum()
    / hasil_perbandingan["Aktual"].abs().sum()
) * 100


# EVALUASI XGBOOST

error_xgb = (
    hasil_perbandingan["Aktual"]
    - hasil_perbandingan["Prediksi_XGBoost"]
)

mae_xgb = error_xgb.abs().mean()

rmse_xgb = (
    error_xgb.pow(2).mean()
) ** 0.5

wape_xgb = (
    error_xgb.abs().sum()
    / hasil_perbandingan["Aktual"].abs().sum()
) * 100


# TABEL EVALUASI

create_evaluation_table(
    mae_arima,
    rmse_arima,
    wape_arima,
    mae_xgb,
    rmse_xgb,
    wape_xgb
)


# ============================================================
# 9. BEST MODEL SELECTION
# ============================================================

st.markdown(
    '<div class="section-heading">Best Model Selection</div>',
    unsafe_allow_html=True
)


# PEMILIHAN MODEL BERDASARKAN WAPE

if wape_xgb < wape_arima:

    model_terbaik = "XGBoost"

    narasi_perbandingan = (
        f"XGBoost menghasilkan nilai MAE sebesar "
        f"{format_angka(mae_xgb)}, RMSE sebesar "
        f"{format_angka(rmse_xgb)}, dan WAPE sebesar "
        f"{format_angka(wape_xgb)}%, lebih rendah dibandingkan "
        f"ARIMA yang memperoleh MAE {format_angka(mae_arima)}, "
        f"RMSE {format_angka(rmse_arima)}, dan WAPE "
        f"{format_angka(wape_arima)}%."
    )

else:

    model_terbaik = "ARIMA"

    narasi_perbandingan = (
        f"ARIMA menghasilkan nilai MAE sebesar "
        f"{format_angka(mae_arima)}, RMSE sebesar "
        f"{format_angka(rmse_arima)}, dan WAPE sebesar "
        f"{format_angka(wape_arima)}%, lebih rendah dibandingkan "
        f"XGBoost yang memperoleh MAE {format_angka(mae_xgb)}, "
        f"RMSE {format_angka(rmse_xgb)}, dan WAPE "
        f"{format_angka(wape_xgb)}%."
    )


st.markdown(
    f"""
    <div class="result-card">
        <div class="result-title">
            {model_terbaik}
        </div>
        <div class="result-content">
            {narasi_perbandingan}
            Dengan demikian, {model_terbaik} dipilih sebagai
            model peramalan terbaik berdasarkan nilai WAPE
            yang lebih rendah.
        </div>
    </div>
    """,
    unsafe_allow_html=True
)


# ============================================================
# 10. 30-DAY SALES FORECAST
# ============================================================

st.markdown(
    '<div class="section-heading">'
    '30-Day Sales Forecast</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="section-description">'
    'Proyeksi kuantitas penjualan harian untuk periode '
    '1–30 Juli 2026 berdasarkan hasil model peramalan.'
    '</div>',
    unsafe_allow_html=True
)


# GRAFIK FORECAST

fig_forecast = px.line(
    forecast_30_hari,
    x="Tanggal",
    y=kolom_forecast,
    markers=True,
    color_discrete_sequence=["#641B32"],
    labels={
        "Tanggal": "Tanggal",
        kolom_forecast: "Prediksi Gross Qty"
    }
)

fig_forecast.update_traces(
    line=dict(
        width=2.5,
        color="#641B32"
    ),
    marker=dict(
        size=6,
        color="#C9A36A",
        line=dict(
            color="#641B32",
            width=1
        )
    ),
    hovertemplate=(
        "<b>%{x|%d %B %Y}</b><br>"
        "Prediksi Gross Qty: %{y:,.0f} unit"
        "<extra></extra>"
    )
)

fig_forecast.update_layout(
    title=dict(
        text="Forecasted Daily Sales",
        font=dict(
            size=13,
            color="#641B32"
        )
    ),
    hovermode="x unified"
)

fig_forecast = style_chart(
    fig_forecast,
    height=350
)

st.plotly_chart(
    fig_forecast,
    use_container_width=True,
    config={
        "displaylogo": False,
        "responsive": True,
        "displayModeBar": False
    }
)


# ============================================================
# 11. FORECAST SUMMARY
# ============================================================

st.markdown(
    '<div class="section-heading">'
    'Forecast Summary</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="section-description">'
    'Ringkasan estimasi kuantitas penjualan selama '
    'periode peramalan.'
    '</div>',
    unsafe_allow_html=True
)


# MENGHITUNG RINGKASAN

forecast_total = forecast_30_hari[kolom_forecast].sum()

forecast_average = forecast_30_hari[kolom_forecast].mean()

peak_index = forecast_30_hari[kolom_forecast].idxmax()

peak_value = forecast_30_hari.loc[
    peak_index,
    kolom_forecast
]

peak_date = forecast_30_hari.loc[
    peak_index,
    "Tanggal"
]

lowest_index = forecast_30_hari[kolom_forecast].idxmin()

lowest_value = forecast_30_hari.loc[
    lowest_index,
    kolom_forecast
]

lowest_date = forecast_30_hari.loc[
    lowest_index,
    "Tanggal"
]


# KPI FORECAST

forecast_kpis = [
    (
        "TOTAL FORECAST",
        format_bulat(forecast_total),
        "UNIT"
    ),
    (
        "AVERAGE DAILY SALES",
        format_angka(forecast_average),
        "UNIT / DAY"
    ),
    (
        "HIGHEST FORECAST",
        format_bulat(peak_value),
        "UNIT"
    ),
    (
        "LOWEST FORECAST",
        format_bulat(lowest_value),
        "UNIT"
    )
]

show_kpi_cards(
    forecast_kpis,
    columns=4
)


# ============================================================
# 12. HIGHEST AND LOWEST FORECAST DETAILS
# ============================================================

st.markdown(
    '<div style="height: 28px;"></div>',
    unsafe_allow_html=True
)

col1, col2 = st.columns(2, gap="large")

with col1:

    st.markdown(
        f"""
        <div class="date-card">
            <div class="date-card-title">
                HIGHEST FORECAST
            </div>
            <div class="date-card-value">
                {format_tanggal(peak_date)}
            </div>
            <div class="date-card-description">
                Proyeksi penjualan mencapai
                <b>{format_bulat(peak_value)} unit</b>.
            </div>
        </div>
        """,
        unsafe_allow_html=True
    )


with col2:

    st.markdown(
        f"""
        <div class="date-card">
            <div class="date-card-title">
                LOWEST FORECAST
            </div>
            <div class="date-card-value">
                {format_tanggal(lowest_date)}
            </div>
            <div class="date-card-description">
                Proyeksi penjualan mencapai
                <b>{format_bulat(lowest_value)} unit</b>.
            </div>
        </div>
        """,
        unsafe_allow_html=True
    )


# ============================================================
# 13. FORECAST DETAIL TABLE
# ============================================================

st.markdown(
    '<div style="height: 24px;"></div>',
    unsafe_allow_html=True
)

with st.expander("Lihat Detail Hasil Peramalan"):

    tabel_forecast = forecast_30_hari.copy()

    tabel_forecast["Tanggal"] = (
        tabel_forecast["Tanggal"]
        .dt.strftime("%d-%m-%Y")
    )

    tabel_forecast[kolom_forecast] = (
        tabel_forecast[kolom_forecast].apply(format_bulat)
    )

    st.dataframe(
        tabel_forecast,
        use_container_width=True,
        hide_index=True
    )


# ============================================================
# 14. NOTES
# ============================================================

st.info(
    """
    **Catatan:** Hasil peramalan merupakan estimasi
    berdasarkan pola data historis. Realisasi penjualan
    dapat berbeda sesuai dengan kondisi pasar, ketersediaan
    produk, dan aktivitas operasional perusahaan.
    """
)


# ============================================================
# 15. FOOTER
# ============================================================

st.markdown("""
<div class="forecast-footer"></div>
""", unsafe_allow_html=True)

st.caption(
    "Forecasting Analysis | Haircare Sales Intelligence & "
    "Forecasting System | Academic Data Science Project"
)


