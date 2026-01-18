import styled from 'styled-components'

export const HomeContainer = styled.div`
  background-color: ${props => props.bgColor};
  min-height: 100vh;
  margin-top: 60px;
  margin-bottom: 60px;
  overflow-y: auto;
  @media screen and (min-width: 768px) {
    margin-left: 250px;
    margin-bottom: 0px;
  }
`

export const BannerContainer = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  height: 200px;
  width: 100%;
  display: ${props => props.display};
  justify-content: center;
  padding: 20px;
`

export const BannerImage = styled.img`
  height: 30px;
  width: 80px;
`

export const BannerText = styled.p`
  color: #000000;
  display: ${props => props.display};
  font-size: 15px;
  font-family: 'Roboto';
  @media screen and (min-width: 576px) {
    font-size: 20px;
    font-family: 'Roboto';
  }
`

export const BannerButton = styled.button`
    background: none;
    color: #000000;
    border: 1px solid: #000000;
    padding-left: 10px;
    padding-right: 10px;
    padding-top: 5px;
    padding-bottom: 5px;
`

export const BannerLeftPart = styled.div`
  width: 50%;
`

export const BannerRightPart = styled.div`
  display: flex;
  justify-content: flex-end;
`

export const BannerCloseButton = styled.button`
  background: none;
  height: 25px;
  border: none;
`

export const SearchContainer = styled.div`
    height: 40px;
    width: 60px;
    display: flex;
    border: 1px solid: #000000;
    border-radius: 3px;
    margin: 20px;
    @media screen and (min-width: 576px) {
        width: 40px;
    }
`

export const SearchInput = styled.input`
  background: none;
  color: ${props => props.color};
  width: 100%;
  padding: 5px;
  font-family: 'Roboto';
  border: none;
  outline: none;
`

export const SearchButton = styled.button`
  background-color: #909090;
  width: 70px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
  cursor: pointer;
`

export const LoaderContainer = styled.div`
  min-height: 80vh;
  display: flex;
  justify-content: center;
  align-items: center;
`
