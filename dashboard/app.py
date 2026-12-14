"""
Retail Inventory and Sales Intelligence System - Dashboard
Reads the views created in Neon PostgreSQL (schema: retail) and shows them
as cards, tables and charts.

Run:  streamlit run app.py
"""

import os

import pandas as pd
import plotly.express as px
import streamlit as st
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv()

st.set_page_config(
    page_title="Retail Inventory & Sales Intelligence",
    page_icon=":material/storefront:",
    layout="wide",
)

# ----------------------------------------------------------------------
# Database connection
# ----------------------------------------------------------------------
DATABASE_URL = st.secrets.get(
    "DATABASE_URL",
    os.getenv("DATABASE_URL", "")
)
if not DATABASE_URL:
    st.error("DATABASE_URL not found. Create a .env file and paste your Neon connection string.")
    st.stop()


@st.cache_resource
def get_engine():
    return create_engine(DATABASE_URL, pool_pre_ping=True)


@st.cache_data(ttl=60)
def load(view_name: str) -> pd.DataFrame:
    """Read one view from the retail schema."""
    with get_engine().connect() as conn:
        return pd.read_sql(text(f"SELECT * FROM retail.{view_name}"), conn)


try:
    reorder = load("v_reorder_list")
    stock = load("v_stock_status")
    valuation = load("v_inventory_valuation")
    daily = load("v_daily_sales")
    monthly = load("v_monthly_revenue")
    performance = load("v_product_performance")
except Exception as e:
    st.error("Could not connect to the database. Check your DATABASE_URL in the .env file.")
    st.exception(e)
    st.stop()

# ----------------------------------------------------------------------
# Sidebar filter
# ----------------------------------------------------------------------
st.sidebar.title("Filters", icon=":material/tune:")
stores = sorted(stock["store_name"].unique())
selected = st.sidebar.selectbox("Store", ["All stores"] + stores)

if st.sidebar.button("Refresh data"):
    st.cache_data.clear()
    st.rerun()


def by_store(df: pd.DataFrame) -> pd.DataFrame:
    return df if selected == "All stores" else df[df["store_name"] == selected]


def style_plot(fig, height: int, *, legend: dict | None = None, show_legend: bool | None = None) -> None:
    layout = {
        "template": "plotly_white",
        "paper_bgcolor": "rgba(0,0,0,0)",
        "plot_bgcolor": "rgba(0,0,0,0)",
        "font": {"family": "Inter, Segoe UI, sans-serif", "color": "#65738A", "size": 11},
        "margin": {"l": 12, "r": 12, "t": 12, "b": 12},
        "height": height,
    }
    if legend is not None:
        layout["legend"] = legend
    if show_legend is not None:
        layout["showlegend"] = show_legend
    fig.update_layout(**layout)


reorder_f = by_store(reorder)
stock_f = by_store(stock)
valuation_f = by_store(valuation)
daily_f = by_store(daily)

# ----------------------------------------------------------------------
# Header + KPI cards
# ----------------------------------------------------------------------
st.title("Retail Inventory & Sales Intelligence", icon=":material/insights:")
st.caption(f"Showing: {selected}")

with st.container(horizontal=True):
    st.metric("Total sales", f"Rs {daily_f['total_revenue'].sum():,.0f}", border=True)
    st.metric("Invoices", f"{int(daily_f['total_invoices'].sum())}", border=True)
    st.metric("Stock value (cost)", f"Rs {valuation_f['stock_value_at_cost'].sum():,.0f}", border=True)
    st.metric("Items to reorder", f"{len(reorder_f)}", border=True)
    st.metric("Out of stock", f"{int((reorder_f['priority'] == 'OUT OF STOCK').sum())}", border=True)

# ----------------------------------------------------------------------
# Reorder list (most important section)
# ----------------------------------------------------------------------
with st.container(border=True):
    st.subheader("Products to reorder", icon=":material/notifications_active:")

    if reorder_f.empty:
        st.success("All products are above their reorder level.")
    else:
        show = reorder_f.copy()
        show = show.rename(
            columns={
                "store_name": "Store",
                "sku": "SKU",
                "product_name": "Product",
                "supplier_name": "Supplier",
                "lead_time_days": "Lead time (days)",
                "quantity_on_hand": "In stock",
                "reorder_level": "Reorder level",
                "qty_already_on_order": "Already ordered",
                "suggested_order_qty": "Suggested qty",
                "estimated_cost": "Est. cost (Rs)",
                "priority": "Priority",
            }
        )
        st.dataframe(show, hide_index=True, alt="Products below their reorder levels, including suggested order quantities")
        st.download_button(
            "Download reorder list (CSV)",
            reorder_f.to_csv(index=False).encode("utf-8"),
            file_name="reorder_list.csv",
            mime="text/csv",
            icon=":material/download:",
        )

# ----------------------------------------------------------------------
# Charts
# ----------------------------------------------------------------------
left, right = st.columns(2)

with left, st.container(border=True):
    st.subheader("Stock status", icon=":material/inventory_2:")
    status_count = stock_f["stock_status"].value_counts().reset_index()
    status_count.columns = ["Status", "Count"]
    fig = px.pie(
        status_count,
        names="Status",
        values="Count",
        hole=0.58,
        color="Status",
        color_discrete_map={
            "OK": "#31A47B",
            "REORDER": "#D7A13D",
            "CRITICAL": "#D58A48",
            "OUT OF STOCK": "#D1665D",
        },
    )
    style_plot(
        fig,
        330,
        legend={"orientation": "h", "y": -0.08, "x": 0.5, "xanchor": "center"},
    )
    st.plotly_chart(fig, width="stretch", alt="Share of filtered inventory that is healthy, due for reorder, critical, or out of stock")

with right, st.container(border=True):
    st.subheader("Daily sales", icon=":material/trending_up:")
    day = daily_f.groupby("sale_day", as_index=False)["total_revenue"].sum()
    fig = px.line(day, x="sale_day", y="total_revenue", markers=True,
                  labels={"sale_day": "Date", "total_revenue": "Revenue (Rs)"})
    fig.update_traces(line={"color": "#416FD1", "width": 3}, marker={"size": 6})
    style_plot(fig, 330, show_legend=False)
    fig.update_xaxes(showgrid=False, linecolor="#E4E9F1", tickfont={"color": "#78859A"})
    fig.update_yaxes(showgrid=True, gridcolor="#EDF1F6", zeroline=False, tickfont={"color": "#78859A"})
    st.plotly_chart(fig, width="stretch", alt="Daily revenue for the selected store filter")

left, right = st.columns(2)

with left, st.container(border=True):
    st.subheader("Top-selling products (all stores)", icon=":material/leaderboard:")
    top = performance.sort_values("revenue", ascending=False).head(10)
    fig = px.bar(top, x="revenue", y="product_name", orientation="h",
                 labels={"revenue": "Revenue (Rs)", "product_name": ""},
                 color_discrete_sequence=["#416FD1"])
    style_plot(fig, 370, show_legend=False)
    fig.update_layout(
        yaxis={"categoryorder": "total ascending", "showgrid": False, "linecolor": "#E4E9F1"},
        xaxis={"showgrid": True, "gridcolor": "#EDF1F6", "zeroline": False},
    )
    fig.update_traces(marker={"cornerradius": 5})
    st.plotly_chart(fig, width="stretch", alt="Ten products with the highest revenue across all stores")

with right, st.container(border=True):
    st.subheader("Stock value per store", icon=":material/store:")
    val = valuation_f.melt(
        id_vars="store_name",
        value_vars=["stock_value_at_cost", "stock_value_at_retail"],
        var_name="Type", value_name="Value",
    )
    val["Type"] = val["Type"].map(
        {"stock_value_at_cost": "At cost", "stock_value_at_retail": "At retail price"}
    )
    fig = px.bar(val, x="store_name", y="Value", color="Type", barmode="group",
                 labels={"store_name": "Store", "Value": "Value (Rs)"},
                 color_discrete_sequence=["#416FD1", "#83A5E4"])
    style_plot(
        fig,
        370,
        legend={"orientation": "h", "y": 1.12, "x": 0.5, "xanchor": "center"},
    )
    fig.update_xaxes(showgrid=False, linecolor="#E4E9F1", tickfont={"color": "#78859A"})
    fig.update_yaxes(showgrid=True, gridcolor="#EDF1F6", zeroline=False, tickfont={"color": "#78859A"})
    st.plotly_chart(fig, width="stretch", alt="Inventory value at cost and retail price by store")

with st.container(border=True):
    st.subheader("Product performance", icon=":material/insights:")
    st.dataframe(performance, hide_index=True, alt="Units sold, revenue, and profit by product")

with st.expander("Full stock status (all products)", icon=":material/inventory_2:"):
    st.dataframe(stock_f, hide_index=True, alt="Stock status for all products in the selected store filter")

with st.expander("Monthly revenue", icon=":material/calendar_month:"):
    st.dataframe(monthly, hide_index=True, alt="Monthly revenue totals")
