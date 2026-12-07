import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import KiwiScene from '@/components/ui/KiwiScene'
import { getAllPosts } from '@/lib/mdx'
import styles from './page.module.css'

export const metadata = {
  title: 'Blog — Sitios web e IA para tu negocio | Rallusigence',
  description: 'Artículos sobre sitios web, IA y marketing digital para negocios mexicanos.',
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
  })
}

export default function Blog() {
  const posts = getAllPosts()

  return (
    <main id="main" className={styles.page}>
      {/* Cabecera: el kiwi lector sobre banda con trama */}
      <section className={`rs-band ${styles.hero}`}>
        <div className={styles.head}>
          <div className={styles.headTexto}>
            <h1 className="rs-display">Blog: sitios web e IA <em>para tu negocio</em></h1>
            <p className={styles.description}>
              Estrategias prácticas para hacer crecer tu negocio en internet.
            </p>
          </div>
          <KiwiScene className={styles.escena}>
            <img
              src="/assets/kiwis/kiwi-lector.svg"
              alt=""
              aria-hidden="true"
              width={260}
              height={260}
              className={`${styles.lector} rs-layer`}
            />
            <img
              src="/assets/kiwis/kiwi-lapiz.svg"
              alt=""
              aria-hidden="true"
              width={110}
              height={110}
              className={`${styles.lapiz} rs-layer`}
            />
            <span className={`${styles.sello} rs-layer`} aria-hidden="true">
              <span className="rs-tag rs-tag--claro rs-tag--derecha">Para leer con calma</span>
            </span>
          </KiwiScene>
        </div>
      </section>

      <section className={`rs-seam ${styles.lista}`} aria-label="Artículos">
        {posts.length > 0 && (
          <span className={`rs-tag rs-tag--seam ${styles.tagTinta}`} aria-hidden="true">
            {posts.length} {posts.length === 1 ? 'artículo' : 'artículos'}
          </span>
        )}
        <div className={styles.container}>
          {posts.length === 0 ? (
            <div className={styles.emptyState}>
              <p>Pronto publicamos el primer artículo.</p>
              <Link
                href="/#paquetes"
                className="rs-btn rs-btn--primary rs-btn--lg"
              >
                Mientras tanto, revisa nuestros paquetes
              </Link>
            </div>
          ) : (
            <div className={styles.postsGrid}>
              {posts.map((post) => (
                <article key={post.slug} className={styles.postCard}>
                  <header className={styles.postHeader}>
                    <time className={`rs-note ${styles.postDate}`} dateTime={post.frontmatter.date}>
                      {formatDate(post.frontmatter.date)}
                    </time>
                    <h2 className={styles.postTitle}>
                      <Link href={`/blog/${post.slug}`}>
                        {post.frontmatter.title}
                      </Link>
                    </h2>
                  </header>

                  <p className={styles.postDescription}>
                    {post.frontmatter.description}
                  </p>

                  <footer className={styles.postFooter}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className={styles.readMore}
                      aria-label={`Leer artículo: ${post.frontmatter.title}`}
                    >
                      Leer artículo
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  </footer>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
