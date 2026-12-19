
import streamlit as st

from src.style import apply_global_style
from src.sidebar import show_project_identity


# ============================================================
# 1. PAGE CONFIGURATION
# ============================================================

st.set_page_config(
    page_title="Haircare Sales Intelligence",
    page_icon="📊",
    layout="wide",
    initial_sidebar_state="expanded"
)


# ============================================================
# 2. APPLY GLOBAL CSS
# ============================================================

apply_global_style()


# ============================================================
# 3. DEFINE APPLICATION PAGES
# ============================================================

overview_page = st.Page(
    "01_Executive_Overview.py",
    title="Executive Overview",
    default=True
)

sales_page = st.Page(
    "pages/02_Sales_Intelligence.py",
    title="Sales Intelligence"
)

forecast_page = st.Page(
    "pages/03_Forecasting_Analysis.py",
    title="Forecasting Analysis"
)


# ============================================================
# 4. CREATE NAVIGATION
# ============================================================

pg = st.navigation(
    [
        overview_page,
        sales_page,
        forecast_page
    ],
    position="hidden"
)


# ============================================================
# 5. DISPLAY CUSTOM SIDEBAR
# ============================================================

show_project_identity(
    overview_page=overview_page,
    sales_page=sales_page,
    forecast_page=forecast_page
)


# ============================================================
# 6. RUN SELECTED PAGE
# ============================================================

pg.run()
