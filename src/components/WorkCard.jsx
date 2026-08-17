import './WorkCard.css'

function WorkCard({ item }) {
  return (
    <div className="work-card">
      <div className="work-card-image">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.title} />
        ) : (
          <span>Preview</span>
        )}
      </div>
      <div className="work-card-body">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </div>
  )
}

export default WorkCard