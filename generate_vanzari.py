import sys
from pathlib import Path

try:
    import numpy as np
    import pandas as pd
    import matplotlib
    matplotlib.use("Agg")  # safe for headless environments; saves to file instead of showing GUI
    import matplotlib.pyplot as plt
except ImportError as e:
    name = getattr(e, "name", str(e))
    print(f"Missing dependency: {name}")
    print("Install dependencies with: python -m pip install numpy pandas matplotlib")
    sys.exit(1)


def main():
    out_dir = Path.cwd() / "out"
    out_dir.mkdir(parents=True, exist_ok=True)

    luni = ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie"]
    vanzari = np.array([1200, 1500, 1300, 1700, 1600, 1800])

    df = pd.DataFrame({"Luna": luni, "Vânzări": vanzari})

    x = np.arange(len(df))
    fig, ax = plt.subplots(figsize=(8, 5))
    ax.plot(x, df["Vânzări"], marker="o", linestyle="-", color="tab:blue")
    ax.set_xticks(x)
    ax.set_xticklabels(df["Luna"], rotation=30, ha="right")
    ax.set_title("Evoluția vânzărilor (6 luni)")
    ax.set_xlabel("Luna")
    ax.set_ylabel("Vânzări")

    offset = (df["Vânzări"].max() - df["Vânzări"].min()) * 0.03
    for xi, y in zip(x, df["Vânzări"]):
        ax.text(xi, y + offset, f"{y}", ha="center", va="bottom", fontsize=9)

    ax.grid(axis="y", linestyle="--", alpha=0.5)
    fig.tight_layout()

    img_path = out_dir / "vanzari_grafic.png"
    fig.savefig(img_path, dpi=150, bbox_inches="tight")
    plt.close(fig)

    csv1 = out_dir / "vanzari.csv"
    csv2 = out_dir / "vanzari_semicolon.csv"
    df.to_csv(csv1, index=False, encoding="utf-8-sig")
    df.to_csv(csv2, sep=";", index=False, encoding="utf-8-sig")

    print(f"Saved: {img_path}")
    print(f"Saved: {csv1}")
    print(f"Saved: {csv2}")


if __name__ == "__main__":
    main()