
import streamlit as st


def show_project_identity(overview_page, sales_page, forecast_page):

    with st.sidebar:

        # BRAND IDENTITY
        st.html("""
        <div class="hc-brand-card">
            <div class="hc-brand-top">
                <div class="hc-logo">H</div>

                <div class="hc-brand-copy">
                    <div class="hc-brand-name">HAIRCARE</div>
                    <div class="hc-brand-subtitle">
                        SALES INTELLIGENCE
                    </div>
                </div>

                <div class="hc-year">2026</div>
            </div>
        </div>

        <div class="hc-menu-heading">
            <span>WORKSPACE</span>
            <div class="hc-menu-line"></div>
        </div>
        """)

        # PAGE NAVIGATION
        st.page_link(
            overview_page,
            label="Executive Overview",
            icon=":material/space_dashboard:"
        )

        st.page_link(
            sales_page,
            label="Sales Intelligence",
            icon=":material/monitoring:"
        )

        st.page_link(
            forecast_page,
            label="Forecasting Analysis",
            icon=":material/query_stats:"
        )

        # PROJECT INFORMATION
        st.html("""
        <div class="hc-project-card">

            <div class="hc-project-heading">
                <span class="hc-project-dot"></span>
                PROJECT INFORMATION
            </div>

            <div class="hc-project-company">
                Haircare Retail Demo
            </div>

            <div class="hc-project-description">
                Sales Analytics &amp; Forecasting
            </div>

            <div class="hc-project-separator"></div>

            <div class="hc-period-heading">
                <span class="hc-period-icon">◷</span>
                DATA PERIOD
            </div>

            <div class="hc-period-value">
                March – June 2026 (Synthetic Demo Data)
            </div>

        </div>

        <div class="hc-sidebar-footer">
            <div class="hc-footer-divider"></div>
            <div class="hc-footer-text">
                <span>© 2026</span>
                <span class="hc-footer-dot">•</span>
                <span>DATA SCIENCE PROJECT</span>
            </div>
        </div>
        """)
