import "./InfoBox.css";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';

export default function InfoBox({info}){
   const CLOUD_URL = "https://plus.unsplash.com/premium_photo-1667143324668-064f130f731d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d2VhdGhlciUyMGJyb2tlbiUyMGNsb3VkZXN8ZW58MHx8MHx8fDA%3D";
   const Hot_URL = "https://plus.unsplash.com/premium_photo-1688804790068-4a0978939cd0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
   const COLD_URL = "https://plus.unsplash.com/premium_photo-1670493556860-13e006e6faa4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Q09MRCUyMFdFQVRIRVJ8ZW58MHx8MHx8fDA%3D";
   const RAIN_URL = "https://images.unsplash.com/photo-1692362385851-cf68a6d9604b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fFJBSU4lMjBXRUFUSEVSfGVufDB8fDB8fHww";
   return(
    <div className="InfoBox">
       <div className="cardInfo"> 
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80
          ? RAIN_URL
          : info.temp >15
          ? Hot_URL
          : COLD_URL
        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
          {info.humidity > 80
          ? <ThunderstormIcon/>
          : info.temp >15
          ? <LocalFireDepartmentIcon/>
          : <AcUnitIcon/>
        }
        </Typography>
        <Typography variant="body2" color= 'text.secondary' component={"span"}>
         <p>Temprature ={info.temp}&deg;C</p>
         <p>Humidity={info.humidity}</p>
         <p>Minmum Temp={info.tempMin}</p>
         <p>Maxmum Temp={info.tempMax} </p>
         <p>The Weather can be described as <i>{info.weather}</i> and feels Like{info.feelsLike}&deg;C</p>
        </Typography>
      </CardContent>
    </Card>
    </div>
    </div>
   );

}