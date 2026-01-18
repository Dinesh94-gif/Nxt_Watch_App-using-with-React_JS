import styled from 'styled-components'

export const VideoPlayer = styled.div`
  padding: 20px;
`

export const PlayVideoTitle = styled.p`
  color: ${props => props.color};
  font-size: 25px;
  font-family: 'Roboto';
`

export const PlayVideoStatusContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`

export const PlayVideoStatus = styled.p`
  color: ${props => props.color};
  font-size: 12px;
  font-family: 'Roboto';
`

export const PlayVideoDot = styled.span`
  height: 20px;
  width: 20px;
  padding-left: 5px;
  padding-right: 5px;
  border-radius: 50%;
`

export const PlaySocialButtonsContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`

export const SocialButtons = styled.button`
  color: ${props => props.color};
  background: none;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 10px;
  border: none;
`

export const ButtonText = styled.span`
  margin-left: 5px;
  @media screen and (max-width: 576px) {
    display: none;
  }
`

export const HrLine = styled.hr`
  border: 1px solid #909090;
`

export const ChannelContainer = styled.div`
  display: flex;
  align-items: flex-start;
  margin-top: 20px;
`

export const ChannelImage = styled.img`
  height: 30px;
  width: 30px;
  margin-right: 20px;
  border-radius: 50px;
`

export const ChannelInfo = styled.div`
  display: flex;
  flex-direction: column;
`

export const ChannelName = styled.p`
  color: ${props => props.color};
  font-size: 14px;
  font-family: 'Roboto';
  margin: 0px;
`

export const ChannelSubscribers = styled.p`
  color: ${props => props.color};
  font-size: 12px;
  font-family: 'Roboto';
`

export const ChannelDescription = styled.p`
  color: ${props => props.color};
  font-size: 14px;
  font-family: 'Roboto';
`

export const ButtonContainer = styled.div`
  background: none;
  display: flex;
`
