import {Link} from 'react-router-dom'

import styled from 'styled-components'

export const GamingContentSection = styled.div`
  display: flex;
  flex-diretion: column;
  justify-content: flex-start;
  padding: 8px;
`

export const GamingThumbNailImage = styled.img`
  height: 300px;
  width: 100vw;
  align-self: center;
  @media screen and (min-width: 768px) {
    width: 280px;
  }
`

export const ItemLink = styled(Link)`
  text-decoration: none;
`

export const GamingListItem = styled.li`
  background: none;
  width: 100%;
  display: flex;
  flex-diretion: column;
  @media screen and (min-width: 768px) {
    width: 280px;
    margin-right: 20px;
  }
`

export const GamingTitle = styled.p`
  color: ${props => props.color};
  font-size: 14px;
  font-family: 'Roboto';
  margin-bottom: 0px;
`

export const GamingViewsAndDate = styled.p`
  color: ${props => props.color};
  font-size: 12px;
  font-family: 'Roboto';
`
