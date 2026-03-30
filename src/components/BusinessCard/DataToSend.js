// import { useContext } from "react";
// import { QRContext } from "../../Context/QRContext";
// import { FormContext } from "../../Context/DataContext";

// const {pathEnd, QRType,qrProps,Dynamic,qrName, setQrName,editItem } = useContext(QRContext);
// const { item } =useContext(FormContext)


// const data={
//     page: QRType,
//     name: qrName,
//     qr_type: Dynamic ? "Dynamic" : "Static",
//     short_url: qrProps.data.url,
//     short_url_code:pathEnd,
//     style :{
//       dot_color: qrProps.color,
//       eye_color: qrProps.cornerSquareColor,
//       eye_ball_color: qrProps.cornerDotColor,
//       bg_color: qrProps.bgColor,
//       dot_type: qrProps.dotType,
//       eye_frame_type: qrProps.cornerSquareType,
//       eye_ball_type: qrProps.cornerDotType,
//       custom_css: "",
//       logo:qrProps.logo
//     },
//     profile:getProfileData,
// }

// export default data

// const getProfileData = () => {
//     // Using findIndex to get both the profile item and its index
//     const itemIndex = item.findIndex((item) => item.type === "Profile" && item.isEnabled);
  
//     if (itemIndex !== -1) {
//       const profileItem = item[itemIndex];
      
   
//       let contactShortcuts = [];
//       if (profileItem.fields.profileData.profileIcon) {
//         contactShortcuts = profileItem.fields.profileConnectData.map((connect, index) => ({
//           type: connect.type,
//           value: connect.value,
//           order: index + 1, 
//         }));
//       }
  
//       return {
       
//         name: profileItem.fields.profileData.name,
//         desc: profileItem.fields.profileData.heading,
//         company:profileItem.fields.profileData.subHeading,
//         pr_img:profileItem.fields.images.profileImage,
//         show_pr_img:profileItem.fields.images.profileShow,
//         br_img:profileItem.fields.images.logoImage,
//         show_brand_img:profileItem.fields.images.logoShow,
//         contact_shortcut_enable:profileItem.fields.profileData.profileIcon,
//         enable_component:profileItem.isEnabled,
//         order: itemIndex,
//         contact_shortcuts: contactShortcuts,
//       };
//     }
  
//     return null; // Return null if no match is found
//   };
  

// "profile":{
//     "name":"Sharon Varghese",
//     "desc":"test",
//     "company":"Abaci Technonogies",
//     // "pr_img":,
//     "show_pr_img": "True",
//     "show_brand_img":"True",
//     // "br_img":,
//     "contact_shortcut_enable": "True",
//     "enable_component":"True",
//     "order":1,
//     "contact_shortcuts":[{
//         "type": "Email",
//         "value":"sharonvarghese1997@gmail.com",
//         "order":1
//     },
//     {
//         "type": "Email",
//         "value":"sharonvarghese1997@gmail.com",
//         "order":2
//     }
//     ]
// },
// "about_me":{
//     "enable_component":"True",
//     "title":"test title",
//     "enable_title_bold":"True",
//     "enable_title_italics":"True",
//     "title_text_allignment":"Left",
//     "desc":"test",
//     "enable_desc_bold":"True",
//     "enable_desc_italics":"True",
//     "desc_text_allignment":"Left",
//     "show_card_background":"True",
//     "order":1
// },
// "contact_us":{
//     "enable_component":"True",
//     "title":"test title",
//     // "icon":
//     "enable_flotting_button":"True",
//     "flotting_button_text":"Viewe",
//     "contact_number_label":"ph",
//     "contact_number":"70256565656",
//     "email_label":"Email",
//     "email":"gsdfsgdfsg@test_mail",
//     "address_label":"Address",
//     "address_line1":"test_address",
//     "address_line2":"test addresss",
//     "city":"kattappana",
//     "state":"kerala",
//     "country":"India",
//     "zipcode":"685511",
//     "direction_button_label":"view on Map",
//     "enable_direction_button":"True",
//     "map_url":"https://maps.app.goo.gl/1tBzTSyCSWi4jcYL7",
//     "show_card_background":"True",
//     "order":1
// },
// "images":{
//     "enable_component":"True",
//     "enable_title_and_desc": "True",
//     "title":"test title",
//     "enable_title_bold":"True",
//     "enable_title_italics":"True",
//     "title_text_allignment":"Left",
//     "desc":"test",
//     "enable_desc_bold":"True",
//     "enable_desc_italics":"True",
//     "desc_text_allignment":"Left",
//     "show_card_background":"True",
//     "order":1,
//     "photo_image":[{
//         // "photo":"",
//         "order":1
//     }]
// },
// "social_media_link":{
//     "enable_component":"True",
//     "title":"test title",
//     "enable_title_bold":"True",
//     "enable_title_italics":"True",
//     "title_text_allignment":"Left",
//     "desc":"test",
//     "enable_desc_bold":"True",
//     "enable_desc_italics":"True",
//     "desc_text_allignment":"Left",
//     "show_card_background":"True",
//     "order":1,
//     "social_media_link_and_types":[{
//         "social_media_type":"Facebook",
//         "url":"https://maps.app.goo.gl/1tBzTSyCSWi4jcYL7",
//         // "logo":"",
//         "title":"Facebook",
//         "enable_subtitle":"True",
//         "subtitle":"Facebook",
//         "order":1
//         },{
//         "social_media_type":"Facebook",
//         "url":"https://maps.app.goo.gl/1tBzTSyCSWi4jcYL7",
//         // "logo":"",
//         "title":"Facebook",
//         "enable_subtitle":"True",
//         "subtitle":"Facebook",
//         "order":2    
//         }
//     ]    
// },
// "other_links":{
//     "enable_component":"True",
//     "title":"test title",
//     "enable_title_bold":"True",
//     "enable_title_italics":"True",
//     "title_text_allignment":"Left",
//     "desc":"test",
//     "enable_desc_bold":"True",
//     "enable_desc_italics":"True",
//     "desc_text_allignment":"Left",
//     "show_card_background":"True",
//     "order":1,
//     "other_link_types":[
//         {
//         "link_type":"Website",
//         "url":"https://maps.app.goo.gl/1tBzTSyCSWi4jcYL7",
//         // "logo":"",
//         "title":"Facebook",
//         "enable_subtitle":"True",
//         "subtitle":"Facebook",
//         "order":1
//         }
//     ]
// },
// "appointment_or_calender_link":{
//     "enable_component":"True",
//     "title":"test title",
//     "enable_title_bold":"True",
//     "enable_title_italics":"True",
//     "title_text_allignment":"Left",
//     "desc":"test",
//     "enable_desc_bold":"True",
//     "enable_desc_italics":"True",
//     "desc_text_allignment":"Left",
//     "show_card_background":"True",
//     "order":1,
//     "appointment_or_calender_link_types":[{
//         "url":"https://maps.app.goo.gl/1tBzTSyCSWi4jcYL7",
//         "button_label":"book now",
//         "order":1
//         }
//     ]
// },
// "form":{
//     "enable_component": "True",
//     "form_name":"Test",
//     "form_type":"Inline",
//     "allow_to_dismiss_form":"True",
//     "form_size":"Full Screen",
//     "show_form":"On Scroll",
//     "delay_time":0,
//     "show_form_once":"True",
//     "terms_and_conditions_label":"Terms and Condition",
//     "completion_message_alert_type":"Toast",
//     "notify_on_submition":"True",
//     "submition_description":"Thank you for your response",
//     "show_card_background":"True",
//     "order":2,
//     "support_form_section":[{
//         "enable_header_image":"True",
//         // "header_image":""
//         "enable_title_and_desc":"True",
//         "title":"Contact Form",
//         "desc":"Please enteer ur contact!",
//         "button_label":"Continue",
//         "order":1,
//         "form_fields_section":[{
//            "field_name":"Name",
//            "field_type":"Text",
//            "is_required":"True",
//            "error_message":"Make sure you enter Name"
//         }
//         ]
