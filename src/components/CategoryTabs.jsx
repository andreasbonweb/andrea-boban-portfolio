import './CategoryTabs.css'

const categories = [
  { key: 'singing', label: 'Singing' },
  { key: 'design', label: 'Design' },
  { key: 'writing', label: 'Writing' },
  { key: 'others', label: 'Others' },
]

function CategoryTabs({ active, onSelect }) {
  return (
    <div className="category-tabs">
      {categories.map(cat => (
        <button
          key={cat.key}
          className={`category-tab${active === cat.key ? ' active' : ''}`}
          onClick={() => onSelect(cat.key)}
        >
          {cat.label}
        </button>
      ))}
    </div>
  )
}

export default CategoryTabs