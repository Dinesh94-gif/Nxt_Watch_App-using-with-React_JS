import styled from 'styled-components'

export const ListItem = styled.li`
  background: none;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-self: center;
  @media screen and (min-width: 768px) {
    width: 280px;
    margin-right: 20px;
  }
`

export const ThumbNailImage = styled.img`
  width: 100%;
`

export const VideoDetails = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-start;
`

export const ProfileImage = styled.img`
  height: 30px;
  width: 30px;
  margin: 20px;
  border-radius: 50px;
`

export const ContentSection = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: 8px;
`

export const Title = styled.p`
  color: ${props => props.color};
  font-size: 14px;
  font-family: 'Roboto';
`

export const ChannelName = styled.p`
  color: ${props => props.color};
  font-size: 12px;
  font-family: 'Roboto';
`

export const DateAndViews = styled.p`
  color: ${props => props.color};
  font-size: 10px;
  font-family: 'Roboto';
`

export const Dot = styled.span`
  height: 20px;
  width: 20px;
  border-radius: 50%;
  padding-left: 5px;
  padding-right: 5px;
`
