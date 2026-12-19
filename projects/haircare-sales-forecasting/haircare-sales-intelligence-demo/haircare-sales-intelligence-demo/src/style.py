
from pathlib import Path
import streamlit as st


# ==========================================
# BASE DIRECTORY
# ==========================================

BASE_DIR = Path(__file__).resolve().parent.parent
ASSETS_DIR = BASE_DIR / "assets"


# ==========================================
# GLOBAL STYLE
# ==========================================

def apply_global_style():

    css_path = ASSETS_DIR / "style.css"

    if not css_path.exists():
        st.warning(
            "File style.css tidak ditemukan. "
            "Pastikan file berada di folder assets."
        )
        return

    css = css_path.read_text(encoding="utf-8")

    st.markdown(
        f"""
        <style>
        {css}
        </style>
        """,
        unsafe_allow_html=True
    )


# ==========================================
# HERO BANNER
# ==========================================

def show_hero_banner():

    banner_path = ASSETS_DIR / "haircare_hero_banner.png"

    if banner_path.exists():

        st.image(
            str(banner_path),
            use_container_width=True
        )

    else:
        st.warning(
            "Banner belum ditemukan. "
            "Pastikan file haircare_hero_banner.png "
            "berada di dalam folder assets."
        )
