import {Link} from 'react-router-dom'

import {formatDistanceToNow} from 'date-fns'

import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

import {
  ListItem,
  ThumbNailImage,
  VideoDetails,
  ProfileImage,
  ContentSection,
  Title,
  ChannelName,
  DateAndViews,
  Dot,
} from './styledComponents'

import './index.css'

const HomeVideoCard = props => {
  const {video} = props
  const {
    id,
    title,
    thumbnailUrl,
    profileImageUrl,
    viewCount,
    name,
    publishedAt,
  } = video

  const publishedTimeToNow = formatDistanceToNow(new Date(publishedAt))

  return (
    <ThemeAndVideoContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        const textColor = isDarkTheme ? '#f9f9f9' : '#231f20'

        return (
          <Link to={`/videos/${id}`} className="link">
            <ListItem>
              <ThumbNailImage src={thumbnailUrl} alt="video thumbnail" />
              <VideoDetails>
                <ProfileImage src={profileImageUrl} alt={name} />
                <ContentSection>
                  <Title color={textColor}>{title}</Title>
                  <ChannelName as="p" color={textColor}>
                    {name}
                  </ChannelName>
                  <DateAndViews color={textColor}>
                    {viewCount} view <Dot>&#8226;</Dot> {publishedTimeToNow}
                  </DateAndViews>
                </ContentSection>
              </VideoDetails>
            </ListItem>
          </Link>
        )
      }}
    </ThemeAndVideoContext.Consumer>
  )
}

export default HomeVideoCard
