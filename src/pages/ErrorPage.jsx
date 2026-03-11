import { useNavigate, useRouteError } from "react-router-dom"

const ErrorPage = () => {
  const err = useRouteError();
  const navigate = useNavigate();
  return (
    <>
      <h1>{err?.data}</h1>
      <button onClick={() => navigate('/')}>Back to Home</button>
    </>

  )
}

export default ErrorPage