import {Link} from 'react-router-dom'

import styled from 'styled-components'

export const NavBar = styled.div`
  display: flex;
`

export const NavigationContainer = styled.div`
  background-color: ${props => props.bgColor};
  height: 90%;
  width: 250px;
  position: fixed;
  top: 60px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  @media screen and (min-width: 768px) {
    display: none;
  }
`

export const NavOptions = styled.ul`
  display: flex;
  flex-direction: column;
  list-style-type: none;
  flex-grow: 1;
  padding: 0px;
  margin-top: 0px;
`

export const NavLink = styled(Link)`
  text-decoration: none;
`

export const NavLinkContainer = styled.li`
  background-color: ${props => props.bgColor};
  padding-left: 20px;
  display: flex;
  flex-direction: row;
  align-items: center;
`

export const NavText = styled.p`
  color: ${props => props.color};
  font-size: 18px;
  font-family: 'Roboto';
  margin-left: 15px;
`

export const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  padding-left: 20px;
`

export const ContactHeading = styled.p`
  color: ${props => props.color};
  font-size: 24px;
  font-family: 'Roboto';
  font-weight: bold;
`

export const ContactIcons = styled.div`
  display: flex;
  align-items: center;
`

export const ContactImage = styled.img`
  height: 25px;
  width: 25px;
  border-radius: 50px;
  margin-right: 10px;
`

export const ContactNote = styled.p`
  color: ${props => props.color};
  font-size: 18px;
  font-family: 'Roboto';
`

export const NavigationSmallContainer = styled.nav`
  background-color: ${props => props.bgColor};
  height: 60%;
  width: 100%;
  position: fixed;
  padding: 10px;
  bottom: 0px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media screen and (min-width: 768px) {
    display: none;
  }
`
