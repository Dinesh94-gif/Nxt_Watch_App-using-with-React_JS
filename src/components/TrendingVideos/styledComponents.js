import styled from 'styled-components'

export const TrendingContainer = styled.div`
    background-color: ${props => props.bgColor};
    min-height: 100vh;
    overflow-y: auto;
    margin-top: 60px;
    margin-bottom: 60px:
    @media screen and (min-width: 768px) {
        margin-left: 250px;
        margin-bottom: 0px:
    }
`

export const TrendingVideoTitle = styled.div`
  display: flex;
  align-items: center;
`

export const TitleIconContainer = styled.div`
  height: 40px;
  width: 40px;
  border-radius: 80px;
  margin-left: 10px;
  margin-right: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  @media screen and (min-width: 768px) {
    margin-left: 40px;
  }
`

export const TrendingText = styled.h1`
  color: ${props => props.color};
  font-size: 24px;
  font-family: 'Roboto';
  @media screen and (min-width: 768px) {
    font-size: 34px;
    font-family: 'Roboto';
  }
`

export const TrendingVideoList = styled.ul`
  display: flex;
  flex-direction: column;
  list-style-type: none;
  padding: 0px;
  margin: 0px;
`

export const TrendingLoaderContainer = styled.div`
  min-height: 80vh;
  display: flex;
  justify-content: center;
  align-items: center;
`
