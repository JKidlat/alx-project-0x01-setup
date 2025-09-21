interface ButtonProps {
  title: string
  onClick: () => void
}

const Button: React.FC<ButtonProps> = ({ title, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
    >
      {title}
    </button>
  )
}

export default Button
