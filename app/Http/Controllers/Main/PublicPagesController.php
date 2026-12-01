<?php
namespace App\Http\Controllers\Main;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Logic\Core\Langs;
use App\Logic\Main\Pages;

class PublicPagesController extends Controller
{
    
    /**
    * Constructor
    *
    * @return void
    */
    public function __construct()
    {
                
    }     
     
    /**
    * Main
    *
    * @access public       
    * @return \Illuminate\Http\Response 
    */
    public function main() {
    //<editor-fold defaultstate="collapsed" desc="main">  
        $lang = Langs::getDefault();
        
        return view('public.main', ['state' => Pages::home($lang)]);
    //</editor-fold>    
    }
    
    /**
    * Home
    *
    * @access public       
    * @return \Illuminate\Http\Response 
    */
    public function home($lang) {
    //<editor-fold defaultstate="collapsed" desc="home">                 
        return view('public.main', ['state' => Pages::home($lang)]);
    //</editor-fold>    
    }
    
    /**
    * privacy_policy
    *
    * @access public       
    * @return \Illuminate\Http\Response 
    */
    public function privacyPolicy($lang) {
    //<editor-fold defaultstate="collapsed" desc="privacy_policy">                 
        return view('public.main', ['state' => Pages::privacyPolicy($lang)]);
    //</editor-fold>    
    }   
    
}
