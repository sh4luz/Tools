from fastapi import FastAPI, Response, Query
from fastapi.middleware.cors import CORSMiddleware
import numpy as np
import matplotlib.pyplot as plt
import sympy as sp
import io

app = FastAPI()

# CORS allow කරනවා ඕනෑම තැනක ඉඳන් access කරන්න
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"status": "Syntiox Graphing API is running", "usage": "/plot?eq=x**2"}

@app.get("/plot")
def generate_graph(
    eq: str = Query(..., description="The math equation (e.g., x**2 + sin(x))"),
    xmin: float = -10.0,
    xmax: float = 10.0,
    color: str = "blue",
    grid: bool = True
):
    try:
        # 1. SymPy පාවිච්චි කරලා string එක math expression එකක් කරනවා
        x = sp.Symbol('x')
        # Security: sympify කරද්දී user input එක math expression එකකට convert කරනවා
        expression = sp.sympify(eq)
        
        # 2. X අගයන් හදාගන්නවා (ලක්ෂ්‍ය 500ක්)
        x_vals = np.linspace(xmin, xmax, 500)
        
        # 3. Expression එක numpy function එකක් කරලා Y අගයන් ගණනය කරනවා
        f = sp.lambdify(x, expression, 'numpy')
        y_vals = f(x_vals)

        # 4. Matplotlib එකෙන් ප්‍රස්තාරය අඳිනවා
        plt.figure(figsize=(10, 6))
        plt.plot(x_vals, y_vals, color=color, linewidth=2, label=f"y = {eq}")
        
        # X සහ Y අක්ෂ මූල ලක්ෂ්‍යය හරහා අඳිනවා
        plt.axhline(0, color='black', linewidth=1)
        plt.axvline(0, color='black', linewidth=1)
        
        if grid:
            plt.grid(True, linestyle='--', alpha=0.7)
            
        plt.title(f"Graph of {eq}")
        plt.legend()

        # 5. Image එක buffer එකට save කරලා return කරනවා (File save කරන්නේ නැතුව)
        buf = io.BytesIO()
        plt.savefig(buf, format="png", bbox_inches='tight')
        buf.seek(0)
        plt.close()

        return Response(content=buf.getvalue(), media_type="image/png")

    except Exception as e:
        return {"error": str(e), "message": "සමීකරණය නිවැරදිව ලබා දෙන්න. උදා: x**2 + 5*x"}

# Vercel එකට අවශ්‍ය entry point එක
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
