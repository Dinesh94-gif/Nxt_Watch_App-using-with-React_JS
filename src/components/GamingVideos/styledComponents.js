import styled from 'styled-components'

export const GamingContainer = styled.div`
  background-color: ${props => props.bgColor};
  min-height: 100vh;
  overflow-y: auto;
  margin-top: 60px;
  margin-bottom: 60px;
  @media screen and (min-width: 768px) {
    margin-left: 250px;
    margin-bottom: 0px;
  }
`

export const GamingVideoTitle = styled.div`
  display: flex;
  align-items: center;
`

export const GamingTitleIconContainer = styled.div`
  height: 40px;
  width: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 80px;
  margin-left: 10px;
  margin-right: 10px;
  @media screen and (min-width: 768px) {
    margin-left: 40px;
  }
`

export const GamingText = styled.h1`
  color: ${props => props.color};
  font-size: 24px;
  font-family: 'Roboto';
  @media screen and (min-width: 768px) {
    font-size: 34px;
    font-family: 'Roboto';
  }
`

export const GamingVideoList = styled.ul`
  display: flex;
  flex-direction: row;
  padding: 0px;
  flex-wrap: wrap;
  list-style-type: none;
  @media screen and (min-width: 768px) {
    margin-left: 40px;
  }
`

export const LoaderContainer = styled.div`
  min-height: 80vh;
  display: flex;
  justify-content: center;
  align-items: center;
`
