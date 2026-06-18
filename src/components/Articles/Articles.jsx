import "./Articles.css";

const Articles = () => {
  return (
    <section className="articles section">
      <div className="container">
        <h2 className="section__title">اخبار و مقالات</h2>

        <div className="articles__list">
          <article className="article">
            <h3>آشنایی با چای ایرانی</h3>
            <p>
              چای ایرانی یکی از محصولات اصیل و مهم در سبد غذایی خانواده‌هاست.
            </p>
          </article>

          <article className="article">
            <h3>محصولات منتخب گلستان</h3>
            <p>مجموعه‌ای از بهترین محصولات با کیفیت و استاندارد بالا.</p>
          </article>

          <article className="article">
            <h3>تاریخچه برند گلستان</h3>
            <p>
              برند گلستان با سال‌ها تجربه در صنعت غذا و نوشیدنی فعالیت می‌کند.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Articles;
