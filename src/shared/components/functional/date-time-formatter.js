import moment from 'moment';

const FormatDateTime = ({ date, format }) => {
    if (!date) {
        return '';
    } else {
        return (
            moment(date).format(format)
        )
    }
}

export default FormatDateTime;