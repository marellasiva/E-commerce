import { useState, useRef, type CSSProperties } from "react";
import {
  Search,
  Heart,
  ShoppingBag,
  Plus,
  Minus,
  X,
  ArrowUpRight,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { phones, filterPhones, total, type Phone } from "./catalog";
import { useShop } from "./store";
const money = (n: number) => "₹" + n.toLocaleString("en-IN");
function Device({ phone }: { phone: Phone }) {
  return (
    <div
      aria-hidden="true"
      className={"device " + phone.brand}
      style={{ "--tint": phone.color } as CSSProperties}
    >
      <div className="back">
        <div className="lens">
          <i />
          <i />
          <i />
        </div>
        <b>◈</b>
      </div>
      <div className="front">
        <span />
      </div>
    </div>
  );
}
type View = "details" | "bag" | "success";
export default function App() {
  const { cart, change, toggle, saved, clear } = useShop();
  const [query, setQuery] = useState(""),
    [brand, setBrand] = useState(""),
    [budget, setBudget] = useState(""),
    [order, setOrder] = useState("");
  const [wish, setWish] = useState(false),
    [item, setItem] = useState(phones[0]),
    [view, setView] = useState<View>("details");
  const dialog = useRef<HTMLDialogElement>(null);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const list = filterPhones(
    query,
    brand,
    Number(budget) || Infinity,
    order,
  ).filter((p) => !wish || saved.includes(p.id));
  function open(v: View, p?: Phone) {
    if (p) setItem(p);
    setView(v);
    dialog.current?.showModal();
  }
  function add(p: Phone) {
    change(p.id, 1);
    open("bag");
  }
  function reset() {
    setBrand("");
    setQuery("");
    setOrder("");
    setBudget("");
    setWish(false);
  }
  function heart(p: Phone) {
    return (
      <button
        className="heart"
        aria-label={"Save " + p.name}
        aria-pressed={saved.includes(p.id)}
        onClick={() => toggle(p.id)}
      >
        <Heart
          size={18}
          fill={saved.includes(p.id) ? "currentColor" : "none"}
        />
      </button>
    );
  }
  return (
    <>
      <header>
        <nav>
          <button className="logo" onClick={reset}>
            <span>◈</span> aurora
          </button>
          <label>
            <Search size={18} />
            <input
              type="search"
              placeholder="Search phones or brands"
              aria-label="Search phones"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <button
            aria-label="Wishlist"
            aria-pressed={wish}
            onClick={() => {
              setWish(!wish);
              setBrand("");
              setBudget("");
              setQuery("");
            }}
          >
            <Heart size={20} /> <span>Saved</span> {saved.length || ""}
          </button>
          <button className="solid" onClick={() => open("bag")}>
            <ShoppingBag size={18} /> Bag ({count})
          </button>
        </nav>
      </header>
      <main>
        {!wish && !query && (
          <section className="hero">
            <div>
              <small>ORBIT SERIES &nbsp; / &nbsp; 01</small>
              <h1>
                Arc Pro<span>.</span>
              </h1>
              <p>12 GB RAM &nbsp;·&nbsp; 256 GB storage &nbsp;·&nbsp; Iris</p>
              <button onClick={() => open("details", phones[0])}>
                Explore Arc Pro <ArrowUpRight size={17} />
              </button>
            </div>
            <Device phone={phones[0]} />
          </section>
        )}
        <div className="heading">
          <h2>
            {wish ? "Saved phones" : "Explore phones"}{" "}
            <small aria-live="polite">{list.length}</small>
          </h2>
          <select
            aria-label="Sort phones"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
          >
            <option value="">Featured</option>
            <option value="asc">Price low to high</option>
            <option value="desc">Price high to low</option>
          </select>
        </div>
        <div className="filters">
          {["", "Orbit", "Luma", "Aster"].map((b) => (
            <button
              key={b}
              aria-pressed={brand === b}
              onClick={() => setBrand(b)}
            >
              {b || "All brands"}
            </button>
          ))}
          <select
            aria-label="Budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          >
            <option value="">Any price</option>
            {[20000, 30000, 50000].map((n) => (
              <option key={n} value={n}>
                Up to {money(n)}
              </option>
            ))}
          </select>
        </div>
        <section className="grid">
          {list.map((p) => (
            <article key={p.id}>
              <div className="photo">
                {heart(p)}
                <button
                  className="show"
                  aria-label={"View " + p.name}
                  onClick={() => open("details", p)}
                >
                  <Device phone={p} />
                </button>
              </div>
              <div className="desc">
                <small>{p.brand}</small>
                <h3>
                  <button onClick={() => open("details", p)}>{p.name}</button>
                </h3>
                <p>
                  {p.ram} GB RAM · {p.storage} GB · {p.finish}
                </p>
                <div className="line">
                  <strong>{money(p.price)}</strong>
                  <button
                    className="plus"
                    aria-label={"Add " + p.name + " to bag"}
                    onClick={() => add(p)}
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
        {!list.length && (
          <div className="empty">
            <h3>
              {wish && !saved.length
                ? "No saved phones yet"
                : "No matching phones"}
            </h3>
            <button className="solid" onClick={reset}>
              Show all phones
            </button>
          </div>
        )}
        <footer>
          Aurora Mobile Hub · Portfolio demo · Fictional products and prices
        </footer>
      </main>
      <dialog
        ref={dialog}
        aria-labelledby="panel"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <section className="panel">
          <div className="line">
            <h2 id="panel">
              {view === "details"
                ? item.name
                : view === "bag"
                  ? "Shopping bag"
                  : "Demo complete"}
            </h2>
            <button aria-label="Close" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          {view === "details" ? (
            <>
              <div className="photo">
                {heart(item)}
                <Device phone={item} />
              </div>
              <p>
                {item.brand} · {item.finish} finish
              </p>
              <p>
                {item.ram} GB RAM · {item.storage} GB storage · {item.battery}{" "}
                mAh
              </p>
              <button className="solid full" onClick={() => add(item)}>
                Add to bag · {money(item.price)} <Plus size={18} />
              </button>
            </>
          ) : view === "success" ? (
            <>
              <CheckCircle size={42} />
              <p>Simulated order only. No payment was taken or order sent.</p>
            </>
          ) : count ? (
            <>
              {phones
                .filter((p) => cart[p.id])
                .map((p) => (
                  <div key={p.id} className="row">
                    <div>
                      <b>{p.name}</b>
                      <p>{money(p.price)} each</p>
                    </div>
                    <button
                      aria-label={"Decrease " + p.name}
                      onClick={() => change(p.id, -1)}
                    >
                      <Minus size={16} />
                    </button>
                    {cart[p.id]}
                    <button
                      aria-label={"Increase " + p.name}
                      onClick={() => change(p.id, 1)}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                ))}
              <div className="line">
                <h3>Total</h3>
                <strong>{money(total(cart))}</strong>
              </div>
              <button
                className="solid full"
                onClick={() => {
                  clear();
                  setView("success");
                }}
              >
                Demo checkout <ArrowRight size={18} />
              </button>
              <p>No payments or personal details required.</p>
            </>
          ) : (
            <p>Your bag is empty.</p>
          )}
          {view !== "details" && (
            <button className="full" onClick={() => dialog.current?.close()}>
              Continue browsing
            </button>
          )}
        </section>
      </dialog>
    </>
  );
}
