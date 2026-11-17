import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useCart } from '@/shop/CartContext'
import { useUnits } from '@/data/queries'
import { formatCurrency } from '@/lib/format'
import { formatPack } from '@/lib/packLabel'
import { productImage } from '@/lib/productImage'
import type { CatalogProduct } from '@/data/types'

interface SpicestProductGridProps {
  products?: CatalogProduct[]
}

const FEATURED_COUNT = 4
const productQuotes: Record<string, string> = {
  'black pepper powder': 'A warm, bold finish in every pinch.',
  'black peppercorns': 'Whole pepper, freshly cracked character.',
  'cold-pressed groundnut oil': 'The golden touch behind everyday cooking.',
  'coriander powder': 'A gentle citrus note for every dish.',
}

export function SpicestProductGrid({ products }: SpicestProductGridProps) {
  const featured = (products ?? []).filter((product) => product.packSizes.length > 0).slice(0, FEATURED_COUNT)
  const [activeId, setActiveId] = useState<string | null>(null)
  const { items, addItem, updateQty } = useCart()
  const { data: units = [] } = useUnits()
  const selectedId = featured.some((product) => product.id === activeId) ? activeId : featured[0]?.id

  return (
    <section id="products" className="featured-range scroll-mt-20 overflow-hidden py-16 sm:py-20 lg:py-28 2xl:py-36">
      <div className="mx-auto w-full max-w-[min(94vw,2200px)] px-4 sm:px-8 lg:px-12 2xl:px-16">
        <div className="mb-9 lg:mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs 2xl:text-sm font-bold uppercase tracking-[0.24em] text-[#f4a66b]">The ISTA collection</p>
            <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl 2xl:text-6xl">Good food begins <span className="italic text-[#f28c43]">here.</span></h2>
            <p className="mt-3 max-w-xl 2xl:max-w-2xl text-sm leading-6 text-[#e7d5c6] sm:text-base 2xl:text-lg">Discover the flavours that bring warmth, colour and character to your table.</p>
          </div>
          <Link to="/shop/all" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#fffaf3] px-5 text-sm font-semibold text-[#39251a] transition-colors hover:bg-[#f8ddc5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">View all products <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>

        {featured.length === 0 ? (
          <p className="rounded-2xl border border-white/20 p-8 text-center text-[#e7d5c6]">No products are available right now.</p>
        ) : (
          <div className="featured-range__items" aria-label="Featured products">
            {featured.map((product, index) => {
              const active = product.id === selectedId
              const pack = product.packSizes[0]
              const quantity = items.find((item) => item.productId === product.id && item.packQty === pack.qty)?.qty ?? 0
              return (
                <article
                  key={product.id}
                  onMouseEnter={() => setActiveId(product.id)}
                  onFocusCapture={() => setActiveId(product.id)}
                  className="featured-range__card"
                  data-active={active}
                >
                  <img src={productImage(product.imageUrl)} alt="" loading="lazy" className="featured-range__image" />
                  <div className="featured-range__shade" />
                  <span className={`absolute left-5 top-4 z-10 text-xs font-bold tracking-[0.16em] ${active ? 'text-[#d85818]' : 'text-white lg:text-[#d85818]'}`}>{String(index + 1).padStart(2, '0')}</span>

                  {active ? (
                    <div className="absolute inset-x-0 bottom-0 z-10 p-5 text-white sm:p-7 lg:p-9 2xl:p-12">
                      <h3 className="font-display text-2xl font-semibold leading-tight sm:text-3xl 2xl:text-4xl">{product.name}</h3>
                      <p className="mt-2 line-clamp-2 max-w-xl 2xl:max-w-2xl text-sm leading-6 text-[#f3e6dc] 2xl:text-base">{product.description || 'A flavourful addition to the meals you make and the moments you share.'}</p>
                      <p className="mt-3 text-xs font-medium text-[#ffb37b]">{formatPack(pack.qty, product.salesUnit, units)} · {formatCurrency(pack.price)} per pack</p>
                      <div className="mt-5 flex items-center gap-3">
                        {quantity > 0 ? (
                          <div className="inline-flex h-11 items-center gap-3 rounded-full bg-[#e85d19] px-1 text-white" role="group" aria-label={`${product.name} quantity`}>
                            <button type="button" onClick={() => updateQty(product.id, pack.qty, quantity - 1)} aria-label={`Decrease ${product.name} quantity`} className="flex size-9 items-center justify-center rounded-full hover:bg-white/20"><Minus className="size-4" /></button>
                            <span className="min-w-5 text-center text-sm font-semibold tabular-nums" aria-live="polite">{quantity}</span>
                            <button type="button" onClick={() => updateQty(product.id, pack.qty, quantity + 1)} aria-label={`Increase ${product.name} quantity`} className="flex size-9 items-center justify-center rounded-full hover:bg-white/20"><Plus className="size-4" /></button>
                          </div>
                        ) : (
                          <button type="button" onClick={() => addItem(product, pack.qty, 1)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#e85d19] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#ca4b0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><ShoppingBag className="size-4" aria-hidden="true" /> Add to cart</button>
                        )}
                        <span className="hidden text-xs italic text-[#f4d1b6] sm:inline">{productQuotes[product.name.toLowerCase()] ?? 'Good flavour makes every meal memorable.'}</span>
                      </div>
                    </div>
                  ) : (
                    <button type="button" onClick={() => setActiveId(product.id)} aria-label={`View ${product.name}`} aria-expanded={false} className="absolute inset-0 z-10 flex items-end p-4 text-left text-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#e85d19] lg:items-center lg:justify-end lg:p-5">
                      <span className="truncate font-display text-lg font-semibold lg:[writing-mode:vertical-rl] lg:rotate-180 lg:overflow-visible lg:whitespace-nowrap">{product.name}</span>
                    </button>
                  )}
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
