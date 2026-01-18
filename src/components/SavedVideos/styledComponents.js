import styled from 'styled-components'

export const SavedContainer = styled.div`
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

export const SavedVideoTitle = styled.div`
  display: flex;
  align-items: center;
`

export const SavedTitleIconContainer = styled.div`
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

export const SavedText = styled.h1`
  color: ${props => props.color};
  font-size: 24px;
  font-family: 'Roboto';
`

export const SavedVideoLists = styled.ul`
  display: flex;
  flex-direction: column;
  list-style-type: none;
  padding: 0px;
  margin: 0px;
`

export const NoSavedVideosView = styled.div`
  background: none;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const NoSavedVideosImage = styled.img`
  width: 200px;
  @media screen and (min-width: 768px) {
    width: 450px;
  }
`

export const NoSavedVideosHeading = styled.h1`
  color: ${props => props.headingColor};
  font-size: 24px;
  font-family: 'Roboto';
  text-align: center;
`

export const NoSavedVideosNote = styled.p`
  color: ${props => props.noteColor};
  font-size: 19px;
  font-family: 'Roboto';
  text-align: center;
`
