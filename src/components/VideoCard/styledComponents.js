import {Link} from 'react-router-dom'

import styled from 'styled-components'

export const TrendingListItems = styled.li`
  background: none;
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
  @media screen and (min-width: 768px) {
    flex-direction: row;
    padding-left: 40px;
  }
`

export const TrendingThumbNailImage = styled.img`
  width: 100%;
  @media screen and (min-width: 768px) {
    width: 300px;
  }
`

export const ItemLink = styled(Link)`
  text-decoration: none;
`

export const TrendingVideoDetails = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-start;
`

export const TrendingProfileImage = styled.img`
  height: 30px;
  width: 30px;
  margin: 20px;
  border-radius: 50px;
  @media screen and (min-width: 768px) {
    display: none;
  }
`

export const TrendingContentSection = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: 8px;
  @media screen and (min-width: 768px) {
    margin-left: 20px;
  }
`

export const TrendingTitle = styled.p`
  color: ${props => props.color};
  font-size: 14px;
  font-family: 'Roboto';
`

export const TrendingChannelName = styled.p`
  color: ${props => props.color};
  font-size: 12px;
  font-family: 'Roboto';
`

export const TrendingViewsAndDate = styled.p`
  color: ${props => props.color};
  font-size: 10px;
  font-family: 'Roboto';
`

export const TrendingDot = styled.span`
  height: 20px;
  width: 20px;
  border-radius: 50%;
  padding-left: 5px;
  padding-right: 5px;
`
