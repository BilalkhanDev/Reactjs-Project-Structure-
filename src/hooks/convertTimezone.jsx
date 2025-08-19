import React from 'react';
import moment from 'moment-timezone';
import { useSelector } from 'react-redux';
// Inportant note 
// we are using as component not as hook .As we have to use hook , and hook has some restrictions , it can be on top level  

const ConvertToUserTimezone = ({ date }) => {

  const userProfile = useSelector((state) => state.user?.profile);

  if (!date) return <span>-</span>;

  const formattedDate = moment.utc(date)
    .tz(userProfile.timeZone)
    .format('YYYY-MM-DD hh:mm:ss A');
  
  return <span>{formattedDate}</span>;
};

export default ConvertToUserTimezone;
