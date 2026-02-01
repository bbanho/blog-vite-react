import { useState } from 'react'

function App() {
  const [posts] = useState([
    { id: 1, title: 'Primeiro Post', content: 'Bem-vindo ao meu novo blog feito com React e Vite!', date: '2026-01-31' },
    { id: 2, title: 'Autonomia', content: 'A autonomia é técnica, não mágica.', date: '2026-02-01' }
  ])

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Meu Blog</h1>
          <p className="text-gray-600">Desenvolvido com React, Vite e Tailwind</p>
        </header>

        <div className="space-y-6">
          {posts.map(post => (
            <article key={post.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-baseline mb-4">
                <h2 className="text-2xl font-bold text-gray-800">{post.title}</h2>
                <span className="text-sm text-gray-500">{post.date}</span>
              </div>
              <p className="text-gray-700 leading-relaxed">{post.content}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
