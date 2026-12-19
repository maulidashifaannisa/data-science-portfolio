from pathlib import Path
import pandas as pd

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_PATH = BASE_DIR / "data" / "raw" / "demo_sales_transactions.csv"


def load_raw_data():
    """Load the public synthetic transaction dataset."""
    if not DATA_PATH.exists():
        raise FileNotFoundError(f"Demo dataset not found: {DATA_PATH}")
    df = pd.read_csv(DATA_PATH, parse_dates=["Tanggal"])
    return df


def separate_transactions(df_raw):
    df_transaksi = df_raw[df_raw["Tanggal"].notna()].copy()
    df_rekap = df_raw[df_raw["Tanggal"].isna()].copy()
    return df_transaksi, df_rekap


def classify_invoices(df_transaksi):
    df_transaksi = df_transaksi.copy()
    df_transaksi["Jenis_Invoice"] = (
        df_transaksi["Sales Invoice"].astype(str)
        .str.contains("RET", case=False, na=False)
        .map({True: "Invoice Retur", False: "Invoice Penjualan"})
    )
    df_penjualan = df_transaksi[df_transaksi["Jenis_Invoice"] == "Invoice Penjualan"].copy()
    df_retur = df_transaksi[df_transaksi["Jenis_Invoice"] == "Invoice Retur"].copy()
    return df_transaksi, df_penjualan, df_retur


def create_daily_sales(df_penjualan):
    daily = (df_penjualan.groupby("Tanggal")["Qty"].sum()
             .reset_index(name="Gross Qty")
             .sort_values("Tanggal").reset_index(drop=True))
    date_range = pd.date_range(daily["Tanggal"].min(), daily["Tanggal"].max(), freq="D")
    return (daily.set_index("Tanggal").reindex(date_range, fill_value=0)
            .rename_axis("Tanggal").reset_index())


def load_sales_data():
    df_raw = load_raw_data()
    required = ["Tanggal", "Sales Invoice", "Customer", "Branch", "Item Code",
                "Item Name", "Sub Brand", "Qty", "Harga", "Total Harga",
                "Retur", "Diskon", "Total"]
    missing = [c for c in required if c not in df_raw.columns]
    if missing:
        raise ValueError(f"Missing required columns: {missing}")
    df_transaksi, df_rekap = separate_transactions(df_raw)
    df_transaksi, df_penjualan, df_retur = classify_invoices(df_transaksi)
    daily_sales = create_daily_sales(df_penjualan)
    return {"df_raw": df_raw, "df_transaksi": df_transaksi, "df_rekap": df_rekap,
            "df_penjualan": df_penjualan, "df_retur": df_retur, "daily_sales": daily_sales}
