*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}
.navbar{
    display:flex;
    justify-content:space-between;
    align-items:center;
    background-color:#0F172A;
    padding:20px 60px;
    position:sticky;
    top:0;
    z-index:1000;

}
.logo h2{
    color:white;
    font-size:25px;
    
}
.logo span{
    color: #F59E0B;
    font-size:11px;
    letter-spacing:3px;
}
.nav-links{
    display:flex;
    list-style:none;
    gap:30px;
}
.nav-links a{
    text-decoration:none;
    color:white;
    font-size:15px;
}
.nav-links a:hover{
    color:#F59E0B;
   
}
.quote-btn{
    background-color: #F59E0B;
    color:#0F172A;
    border-radius:5px;
    font-weight:bold;
    padding:12px 22px;
    text-decoration:none;
}
quote-btn:hover{
     transform:translateY(-2px);
     background-color: #D97706;
}
.hero{
    min-height:600px;
    background-image:linear-gradient(
            rgba(15, 23, 42, 0.65),
            rgba(15, 23, 42, 0.75)
        ),
        url("./excavator.jpg");
        background-size:cover;
        background-position:center;
        background-repeat:no-repeat;
        display:flex;
        align-items:center;
        padding: 80px 60px;
}
.hero-content{
    max-width:600px;
}
.hero-content h1{
    color:white;
    font-size:55px;
    line-height:1.2;
    margin-bottom:25px;
    font-weight:bold;
}
.hero-content p{
     color:#E2E8F0;
     line-height:1.5px;
     margin-bottom:30px;
     font-size:20px;
}
.hero-btn{
    display:flex;
    gap:20px;
}
.services-btn,.contact-btn{
    text-decoration:none;
    font-weight:bold;
    padding: 15px 25px;
    border-radius:5px;
}
.services-btn{
background-color:#F59E0B;
color:#0F172A;
}
.contact-btn{
    color:white;
    border:2px solid white;
}
.services-btn:hover{
    background-color: #D97706;
}
.contact-btn:hover{
    background-color:white;
    color:#0F172A;
}
.about{
    display:flex;
    justify-content:space-between;
    align-items:center;
    padding:100px 60px;
    background-color:#F8FAFC;
    gap:50px;
}
.about-content{
    flex:1;
}
about-content h2{
    color: #0F172A;
    font-size:38px;
    margin-bottom:30px;
}
.about-content p{
    color:#475569;
    line-height:1.5;
    font-size:16px;
    margin-bottom:20px;
}
.about-img{
    flex:1;

}
.about-img img{
    width:100%;
    height:auto;
    object-fit:cover;
    border-radius:10px;

}
.about-btn{
    background-color:#F59E0B;
    color:#0F172A;
    padding:15px 25px;
    border-radius:5px;
    display:inline-block;
    font-weight:bold;
    text-decoration:none;

}
.about-btn:hover {
    background-color: #D97706;
}
.services{
    background-color:#F1F5F9;
    padding:100px 60px;
}
.service-heading{
    text-align:center;
    margin-bottom:30px;
    background-color:#D97706;
}
.service-heading h2{
    color:#0F172A;
    font-size:36px;
    margin-bottom:15px;
}
.service-heading p{
    color:wheat;
    font-size:16px;
}
.service-container{
    display:grid;
    grid-template-columns:repeat(4,1fr);
    gap:25px;

}
.service-card
{
    background-color:white;
    padding:20px;
    border-radius:5px;
}
.service-card img{
    width:100%;
    height:auto;
    object-fit:cover;
    border-radius:25px;
    margin-bottom:20px;
}
.services h3{
    color:#172A;
    font-size:21px;
    margin-bottom:12px;
}
.service-card p{
    color:#64748B;
    font-size:14px;
    line-height:1.7;
    margin-bottom:20px;
}
.service-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}
.contact{
    padding:100px 60px;
    background-color: #F8FAFC;
}
.contact-heading{
    text-align:center;
    margin-bottom:10px;
    background-color:#D97706;
}
.contact-heading h2{
    color: #0F172A;
    font-size:36px;
    margin-bottom:15px;
}
.contact-heading p{
    color:wheat;
    font-size:16px;
}
.contact-container{
    display:grid;
    grid-template-columns:1fr,1fr;
    gap:30px;
}
.contact-info{
    background-color: #0F172A;
    color:#D97706;
    padding:40px;
    border-radius:15px;
}
.contact-info h3{
    font-size:26px;
    margin-bottom:10px;
}
.contact-item{
    padding:40px;
    border-radius:15px;
    background-color:#0F172A;
    color:#D97706;
}
.contact-item h4{
    font-size:26px;
    font-weight:bold;
    margin-bottom:10px;
}
.contact-item p{
    font-size:16px;
    color:#E2E8F0;
}
.contact-form{
    padding:40px;
    background-color:#0F172A;
    border-radius:20px;
    margin-top:30px;
}
.contact-form h3{
    color: #D97706;
    font-size:36px;
    margin-bottom:25px;
    background-color:white;
    border:2px solid #D97706;
    border-radius:5px;
    text-align:center;
}
.contact-form label{
    color: #D97706;
    font-weight:bold;
    display:block;
    margin-bottom:10px;
}
.contact-form input,.contact-form textarea{
    font-size:16px;
    padding:20px;
    margin-bottom:20px;
    border:2px solid black;
    border-radius:5px;
    
}
.contact-form input:focus,
.contact-form textarea:focus {
    outline: none;
    border-color: #F59E0B;
}
.submit-btn {
    background-color: #F59E0B;
    color: #0F172A;
    border: none;
    padding: 14px 25px;
    border-radius: 5px;
    font-size: 15px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}
/* Footer Section */

.footer {
    background-color: #0F172A;
    color: white;
    padding: 60px 60px 20px;
}

.footer-container {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 40px;
}

.footer h3 {
    color: #F59E0B;
    margin-bottom: 20px;
}

.footer-about h2 {
    font-size: 23px;
    margin-bottom: 15px;
}

.footer-about span {
    color: #F59E0B;
}

.footer p {
    color: #CBD5E1;
    line-height: 1.7;
}

.footer ul {
    list-style: none;
}

.footer li {
    margin-bottom: 12px;
    color: #CBD5E1;
}

.footer a {
    text-decoration: none;
    color: #CBD5E1;
    transition: 0.3s;
}

.footer a:hover {
    color: #F59E0B;
}

.footer-bottom {
    text-align: center;
    border-top: 1px solid #334155;
    margin-top: 40px;
    padding-top: 20px;
}
.projects{
    background-color: #F8FAFC;
    padding:100px 60px;
}
.project-heading{
    text-align:center;
    margin-bottom:50px;
    background-color:#D97706;
}
.project-heading h2{
    color: #0F172A;
    font-size:36px;
    margin-bottom:15px;
}
.project-heading p{
    color: white;
    font-size:16px;
}

.project-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
}
.project-card {
    background-color: white;
    border-radius: 10px;
   overflow:hidden;
   }

.project-card img {
    width: 100%;
    height: 230px;
    object-fit: cover;
    display: block;
}

.project-card:hover {
    transform: translateY(-8px);
  }

  .project-content {
    padding: 25px;
}

.project-content span {
    color: #D97706;
    font-size: 14px;
    font-weight: bold;
}

.project-content h3 {
    color: #0F172A;
    font-size: 21px;
    margin: 12px 0;
}

.project-content p {
    color: #64748B;
    font-size: 14px;
    line-height: 1.7;
    margin-bottom: 20px;
}
.project-btn {
    display: inline-block;
    background-color: #F59E0B;
    color: #0F172A;
    padding: 12px 20px;
    border: none;
    border-radius: 5px;
    font-size: 14px;
    font-weight: bold;
    text-decoration: none;
    cursor: pointer;
    transition: 0.3s;
}
.project-btn:hover {
    background-color: #D97706;
    transform: translateY(-2px);
}
.project-content [id^="details-"] {
    margin-top: 20px;
    padding: 15px;
    background-color: #F1F5F9;
    border-left: 4px solid #F59E0B;
    border-radius: 5px;
}

.equipments {
    background-color: #F8FAFC;
    padding: 100px 60px;
}

.equipment-heading {
    text-align: center;
    margin-bottom: 50px;
}

.equipment-heading h2 {
    color: #0F172A;
    font-size: 36px;
    margin-bottom: 15px;
}

.equipment-heading p {
    color: #64748B;
    font-size: 16px;
    line-height: 1.7;
}

.equipment-container {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 25px;
}

.equipment-card {
    background-color: white;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    transition: 0.3s;
}

.equipment-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.equipment-card img {
    width: 100%;
    height: 220px;
    object-fit: cover;
    display: block;
}

.equipment-content {
    padding: 20px;
}

.equipment-content h3 {
    color: #0F172A;
    font-size: 20px;
    margin-bottom: 12px;
}

.equipment-content p {
    color: #64748B;
    font-size: 14px;
    line-height: 1.7;
    margin-bottom: 20px;
}

.equipment-btn {
    display: inline-block;
    background-color: #F59E0B;
    color: #0F172A;
    padding: 12px 20px;
    border-radius: 5px;
    text-decoration: none;
    font-weight: bold;
}

.equipment-btn:hover {
    background-color: #D97706;
}

@media (max-width: 992px) {

    .equipment-container {
        grid-template-columns: repeat(2, 1fr);
    }

}

@media (max-width: 600px) {

    .equipments {
        padding: 60px 20px;
    }

    .equipment-container {
        grid-template-columns: 1fr;
    }
}

