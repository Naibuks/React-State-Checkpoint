
const HOC = ({ children}) => {

    return (
        <>
          <h1>This the Header</h1>
            {children}
            <p>This is the ending of the HOC</p>
        </>
    )
}

export default HOC;
