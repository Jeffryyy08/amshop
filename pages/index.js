import { supabase } from '../lib/supabase'

export default function Home({ productos }) {
  return (
    <div>
      <h1>AmShop 🛒</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '20px' }}>
        {productos.map((p) => (
          <div key={p.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
            <img src={p.imagen} alt={p.nombre} width="150" />
            <h3>{p.nombre}</h3>
            <p>{p.descripcion}</p>
            <p><b>₡{p.precio}</b></p>
          </div>
        ))}
      </div>
    </div>
  )
}

export async function getServerSideProps() {
  const { data: productos } = await supabase.from('productos').select('*')
  return { props: { productos } }
}
