import styled from 'styled-components'

import {Link} from 'react-router-dom'

export const NavbarHeader = styled.nav`
  background-color: ${props => props.bgColor};
  height: 60px;
  width: 100%;
  padding: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media screen and (min-width: 768px) {
    padding-left: 30px;
    padding-right: 30px;
  }
`

export const PopupDesignLogo = styled.img`
  height: 60px;
  width: 80px;
  @media screen and (min-width: 768px) {
    height: 40px;
    width: 100px;
  }
`

export const ActionsContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`

export const ThemeButton = styled.button`
  background: none;
  border: none;
  margin-right: 10px;
`

export const LogoutButton = styled.button`
  background-color: ${props => props.bgColor};
  color: ${props => props.color};
  border: 1px solid;
  border-color: ${props => props.color};
  margin-left: 6px;
  border-radius: 5px;
  font-family: 'Roboto';
  padding-left: 10px;
  padding-right: 10px;
  padding-top: 5px;
  padding-bottom: 5px;
  @media screen and (min-width: 768px) {
    display: none;
  }
`

export const LogoutIconButton = styled.button`
  background: none;
  border: none;
  @media screen and (min-width: 768px) {
    display: none;
  }
`

export const ProfileImage = styled.img`
  height: 30px;
  width: 30px;
  margin-right: 10px;
`

export const ModalContainer = styled.div`
  background-color: #cbd5e1;
  border-radius: 10px;
  height: 150px;
  width: 250px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  @media screen and (min-width: 768px) {
    height: 200px;
    width: 400px;
  }
`

export const CloseButton = styled.button`
  background-color: transparent;
  color: grey;
  border: 1px solid grey;
  border-radius: 5px;
  padding: 8px;
  padding-left: 12px;
  padding-right: 12px;
  font-size: 12px;
  font-family: 'Roboto';
  font-weight: bold;
  margin: 12px;
  outline: none;
  cursor: pointer;
  @media screen and (min-width: 768px) {
    font-size: 12px;
    font-family: 'Roboto';
    padding: 12px;
    padding-left: 20px;
    padding-right: 20px;
  }
`

export const ConfirmButton = styled.button`
  background-color: #3b82f6;
  color: #ffffff;
  align-self: flex-end;
  border: 1px solid #3b82f6;
  border-radius: 5px;
  padding: 8px;
  padding-left: 12px;
  padding-right: 12px;
  font-size: 12px;
  font-family: 'Roboto';
  font-weight: bold;
  margin: 12px;
  outline: none;
  cursor: pointer;
  @media screen and (min-width: 768px) {
    font-size: 14px;
    font-family: 'Roboto';
    padding: 12px;
    padding-left: 20px;
    padding-right: 20px;
  }
`

export const ModalDesc = styled.p`
  color: #000000;
  margin: 10px;
  font-size: 15px;
  font-family: 'Roboto';
  text-align: center;
  @media screen and (min-width: 768px) {
    font-size: 18px;
    font-family: 'Roboto';
  }
`

export const ButtonsContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`

export const LogoLink = styled(Link)`
  text-decoration: none;
`
