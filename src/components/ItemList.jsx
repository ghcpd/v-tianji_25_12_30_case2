import { memo } from 'react'

const ItemList = ({ items, onAction, temp, setTemp }) => {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>No items found</p>
      </div>
    )
  }

  return (
    <div className="item-list">
      {items.map((item, index) => (
        <Item
          key={item.id || index}
          item={item}
          index={index}
          onAction={onAction}
          temp={temp}
          setTemp={setTemp}
        />
      ))}
    </div>
  )
}

const Item = memo(({ item, index, onAction, temp, setTemp }) => {
  const handleClick = () => {
    onAction('toggle', index)
  }

  const handleDelete = (e) => {
    e.stopPropagation()
    onAction('remove', index)
  }

  const isActive = temp === index

  return (
    <div
      className={`item ${item.status ? 'completed' : ''} ${isActive ? 'active' : ''}`}
      onClick={handleClick}
      onMouseEnter={() => setTemp(index)}
      onMouseLeave={() => setTemp(null)}
    >
      <div className="item-content">
        <span className="item-text">{item.text}</span>
        {item.meta && (
          <span className="item-meta">{item.meta}</span>
        )}
      </div>
      <button
        className="delete-btn"
        onClick={handleDelete}
        aria-label="Delete item"
      >
        ×
      </button>
    </div>
  )
})

Item.displayName = 'Item'

export default ItemList

