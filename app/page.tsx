import { products } from "@/data/products";

const storeName = "Artes da Mimi";
const whatsappNumber = "5511960438089"; // Troque pelo WhatsApp real com DDD. Exemplo: 5511999999999
const instagramUser = "mimiartes2025"; // Troque pelo Instagram real, sem @
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

function asset(path: string) {
  return `${basePath}${path}`;
}

export default function Home() {
  const whatsappMessage = encodeURIComponent(
    "Olá! Vi o site da Artes da Mimi e gostaria de fazer um orçamento de amigurumi."
  );

  return (
    <main>
      <section className="hero" id="inicio">
        <nav className="nav" aria-label="Navegação principal">
          <a className="brand" href="#inicio" aria-label="Artes da Mimi - início">
            <img src={asset("/images/logo-artes-da-mimi.jpeg")} alt="Logo Artes da Mimi" />
            <span>{storeName}</span>
          </a>
          <div className="navLinks">
            <a href="#trabalhos">Trabalhos</a>
            <a href="#encomendas">Encomendas</a>
            <a href="#contato">Contato</a>
          </div>
        </nav>

        <div className="heroGrid">
          <div className="heroText">
            <p className="eyebrow">Amigurumis artesanais sob encomenda</p>
            <h1>Peças fofas, únicas e feitas pontinho por pontinho.</h1>
            <p className="heroDescription">
              A {storeName} transforma linhas em bichinhos, personagens e presentes afetivos.
              Tudo é produzido com cuidado, acabamento caprichado e aquele charme de trabalho feito à mão.
            </p>
            <div className="heroActions">
              <a
                className="button primary"
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
              >
                Pedir orçamento
              </a>
              <a className="button secondary" href="#trabalhos">
                Ver trabalhos
              </a>
            </div>
          </div>

          <div className="heroCard" aria-label="Destaque de amigurumi artesanal">
            <img src={asset("/images/amigurumi-porquinho.jpeg")} alt="Amigurumi de porquinha artesanal" />
            <div className="floatingBadge">feito com carinho</div>
          </div>
        </div>
      </section>

      <section className="section intro" aria-label="Sobre a loja">
        <div>
          <p className="sectionLabel">Sobre</p>
          <h2>Presentes que não parecem sair de prateleira.</h2>
        </div>
        <p>
          Cada peça pode ser pensada para nascimento, aniversário, decoração, lembrancinha ou coleção.
          É o tipo de presente que chega dizendo: “foi feito para você”. Golpe baixo no coração, no melhor sentido.
        </p>
      </section>

      <section className="section" id="trabalhos">
        <div className="sectionHeader">
          <p className="sectionLabel">Portfólio</p>
          <h2>Alguns trabalhos</h2>
          <p>Uma seleção de peças para apresentar o estilo, o acabamento e a delicadeza do trabalho artesanal.</p>
        </div>

        <div className="gallery">
          {products.map((product) => (
            <article className="productCard" key={product.title}>
              <div className="productImageWrap">
                <img src={asset(product.image)} alt={product.alt} />
              </div>
              <div className="productContent">
                <span>{product.category}</span>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section order" id="encomendas">
        <div className="orderCard">
          <p className="sectionLabel">Como encomendar</p>
          <h2>Do jeitinho que você imaginou.</h2>
          <div className="steps">
            <div>
              <strong>1</strong>
              <p>Envie uma referência ou ideia da peça.</p>
            </div>
            <div>
              <strong>2</strong>
              <p>Definimos tamanho, cores, prazo e valor.</p>
            </div>
            <div>
              <strong>3</strong>
              <p>A produção começa e você acompanha o progresso.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section contact" id="contato">
        <div>
          <p className="sectionLabel">Contato</p>
          <h2>Bora transformar linha em fofura?</h2>
          <p>
            Chame no WhatsApp para orçamento, prazo de produção e disponibilidade de agenda.
          </p>
        </div>
        <div className="contactActions">
          <a
            className="button primary"
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <a
            className="button secondary"
            href={`https://instagram.com/${instagramUser}`}
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </div>
      </section>

      <footer>
        <p>© 2026 {storeName}. Todos os direitos reservados.</p>
        <p>Amigurumis sob encomenda com delicadeza, qualidade e atenção aos detalhes.</p>
      </footer>
    </main>
  );
}
