import styled from 'styled-components'

export const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const FormContainer = styled.form`
  width: 350px;
  padding: 30px;
  display: flex;
  flex-direction: column;
  box-shadow: 0px 4px 8px 0 rgba(0, 0, 0, 0.2);
`

export const LoginLogo = styled.img`
  width: 180px;
  align-self: center;
  margin-bottom: 15px;
`

export const InputContainer = styled.div`
  width: 100%;
  margin-top: 15px;
`

export const LoginButton = styled.button`
  background-color: #4f46e5;
  color: #ffffff;
  height: 30px;
  width: 100%;
  border: none;
  border-radius: 5px;
  font-size: 15px;
  font-family: 'Roboto';
  margin-top: 20px;
`

export const SubmitError = styled.p`
  color: #ff0b37;
  font-size: 15px;
  font-family: 'Roboto';
`

export const InputLabel = styled.label`
  color: #ff0b37;
  font-size: 12px;
  font-family: 'Roboto';
  font-weight: 500;
`

export const UserInput = styled.input`
    color: #475569;
    height: 30px;
    width: 100%;
    border: 1px solid: #94a3b8;
    border-radius: 4px;
    padding: 8px;
    font-size: 15px;
    font-family: "Roboto";
    margin-top: 5px;
    outline: none;
`

export const CheckboxContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin: 12px;
`

export const Checkbox = styled.input`
  height: 15px;
  width: 15px;
  margin-right: 5px;
`

export const ShowPassword = styled.label`
  color: #1e293b;
  font-size: 15px;
  font-family: 'Roboto';
`
