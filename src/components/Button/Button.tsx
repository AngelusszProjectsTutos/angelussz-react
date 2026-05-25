interface Props {
  label:string,
  parentMethod: () => void

}
export const Button = ({
  label,
  parentMethod
}:Props) => {
  return (
    <>
        <button
          type="button"
          className="custom-button"
          onClick={parentMethod}
        >
          {label}
        </button>
    </>
  )
}