import { Link } from "react-router-dom";
export default function About() {
  return (
    <>
      <section className="page-intro container">
        <p className="eyebrow">Наш магазин</p>
        <h1 className="page-intro__title">О ТехноЛавке</h1>
        <p className="page-intro__text">
          Мы помогаем разобраться в технике без сложных терминов: сравнить
          устройства, выбрать подходящую модель и оставить заявку.
        </p>
      </section>
      <article className="about-showcase">
        <div className="about-showcase__content">
          <p className="eyebrow">Технологии рядом</p>
          <h2>Выбирайте устройства, которые подходят именно вам</h2>
          <p>
            От беспроводных наушников до аксессуаров для рабочего места — в
            «ТехноЛавке» собраны решения для разных задач. Сравнивайте, изучайте
            и находите свой вариант без лишней сложности.
          </p>
          <Link className="button button--light" to="/catalog">
            Посмотреть каталог
          </Link>
        </div>
        <div className="about-showcase__visual">
          <img
            alt="Беспроводные наушники в каталоге ТехноЛавки"
            height="360"
            loading="lazy"
            src={import.meta.env.BASE_URL+"images/headphones.svg"}
            width="400"
          />
        </div>
      </article>
      <section className="section container about-content">
        <article className="about-content__panel">
          <p className="eyebrow">Наша идея</p>
          <h2>Техника, которая делает день удобнее</h2>
          <p>
            «ТехноЛавка» — магазин техники и аксессуаров, в котором главное —
            удобный выбор, понятные характеристики и внимание к деталям. В
            основе концепции — небольшая команда энтузиастов, которым нравится
            объяснять технологии простыми словами.
          </p>
          <p>
            Всё началось с идеи собрать в одном месте устройства для трёх
            привычных сценариев: учёбы, работы и отдыха. Вместо перегруженного
            каталога мы решили сделать акцент на понятных описаниях, заметных
            ценах и удобном оформлении заявки.
          </p>
          <p>
            Со временем концепция расширилась: к наушникам добавились
            портативные колонки, умные часы, клавиатуры, мыши и внешние
            аккумуляторы. Мы стремимся к тому, чтобы посетитель мог сравнить
            несколько вариантов и уверенно выбрать подходящий.
          </p>
          <p className="about-disclaimer">
            Мы стремимся делать выбор техники простым, удобным и понятным.
          </p>
          <Link className="button button--primary" to="/catalog">
            Перейти в каталог ↗
          </Link>
        </article>
        <aside className="about-content__facts">
          <div>
            <strong>15</strong>
            <span>товаров в каталоге</span>
          </div>
          <div>
            <strong>3</strong>
            <span>основные категории техники</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>доступ к каталогу и информации</span>
          </div>
        </aside>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Наш подход</p>
            <h2 className="section-heading__title">
              Что важно для «ТехноЛавки»
            </h2>
          </div>
          <p className="section-heading__text">
            Мы продумали путь от первого знакомства с товаром до отправки
            заявки.
          </p>
        </div>
        <div className="info-grid">
          <article className="info-card">
            <span aria-hidden="true" className="info-card__icon">
              ✓
            </span>
            <h3>Понятные характеристики</h3>
            <p>
              Короткие описания помогают быстро оценить назначение устройства и
              сравнить основные параметры без лишней информации.
            </p>
          </article>
          <article className="info-card">
            <span aria-hidden="true" className="info-card__icon">
              ♡
            </span>
            <h3>Внимание к деталям</h3>
            <p>
              Адаптивная вёрстка, удобные кнопки и читаемые формы делают
              знакомство с каталогом комфортным на телефоне и компьютере.
            </p>
          </article>
          <article className="info-card">
            <span aria-hidden="true" className="info-card__icon">
              ↗
            </span>
            <h3>Простой путь к выбору</h3>
            <p>
              Можно перейти от карточки товара к заявке, а при возникновении
              вопросов — открыть страницу контактов.
            </p>
          </article>
        </div>
      </section>
      <section className="section section--tinted">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Как развивалась идея</p>
              <h2 className="section-heading__title">История магазина</h2>
            </div>
          </div>
          <div className="story-timeline">
            <article className="story-step">
              <span className="story-step__number">01</span>
              <div>
                <h3>Начало — идея понятного каталога</h3>
                <p>
                  Мы начали с простого вопроса: как помочь человеку быстро
                  выбрать нужный гаджет, не открывая десятки вкладок? Так
                  появилась концепция небольшого магазина с ясной навигацией.
                </p>
              </div>
            </article>
            <article className="story-step">
              <span className="story-step__number">02</span>
              <div>
                <h3>Первые страницы и карточки товаров</h3>
                <p>
                  Появились главная страница, каталог, карточка товара и форма
                  заявки. Мы уделили внимание структуре, визуальной иерархии и
                  удобству поиска информации.
                </p>
              </div>
            </article>
            <article className="story-step">
              <span className="story-step__number">03</span>
              <div>
                <h3>Адаптивность и доступность</h3>
                <p>
                  Следующим шагом стали адаптивные изображения, медиазапросы,
                  понятные подписи полей и проверка доступности сайта.
                </p>
              </div>
            </article>
            <article className="story-step">
              <span className="story-step__number">04</span>
              <div>
                <h3>Развитие ассортимента</h3>
                <p>
                  Каталог расширился новыми моделями техники, а страницы
                  получили больше полезной информации для посетителей.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section container about-bottom">
        <div>
          <p className="eyebrow">Продолжим знакомство?</p>
          <h2>Подберите устройство под свой ритм</h2>
          <p>
            Загляните в каталог, сравните варианты и оставьте заявку. Если
            остались вопросы — напишите нам.
          </p>
        </div>
        <div className="about-bottom__actions">
          <Link className="button button--primary" to="/catalog">
            Смотреть каталог
          </Link>
          <Link className="button button--outline" to="/contacts">
            Наши контакты
          </Link>
        </div>
      </section>
    </>
  );
}
