<?php
namespace App\Logic\Main;

use App\Helpers\Core\MetaHelper;

use App\Logic\CMS\Data;
use App\Logic\Core\MetaData;
use App\Logic\Core\Store;

class Pages
{
    
    /**
     * Get common state for every page
     *
     * @access public
     * @param  string $lang - current lang            
     * @return void
     */
    public static function getCommonState($lang) {
    //<editor-fold defaultstate="collapsed" desc="getCommonState">
        return [
            'marketing_cookies' => session()->get('marketing_cookies','notVisted')
        ];
    //</editor-fold>  
    }

     /**
     * Get common content
     *
     * @access public           
     * @return array
    */
    public static function getCommonContent() {
    //<editor-fold defaultstate="collapsed" desc="getCommonContent"> 
        return [
                  
        ];
    //</editor-fold>
    }    
    
    /**
     * Get common content
     *
     * @access public           
     * @return array
    */
    public static function getCommonCollections() {
    //<editor-fold defaultstate="collapsed" desc="getCommonCCollections"> 
        return [
           
        ];
    //</editor-fold>
    }    
    
    /**
     * Home page
     *
     * @access public           
     * @param  string $lang - current lang 
     * @return array
    */
    public static function home($lang) {
    //<editor-fold defaultstate="collapsed" desc="home"> 

        $content = array_merge(self::getCommonContent(), [
           
        ]);
        
        $collections = array_merge(self::getCommonCollections(), [
           
        ]);
      
        $state = self::getCommonState($lang);
        
        $data = Data::get($lang, [
            'content' => $content,
            'collections' => $collections
        ]);
        
        $state = array_merge($state, $data);
          
        $state['Menu'] = ['current' => 'home'];

        $state['Page'] = [];        
        $state['Page']['current'] = 'home';
        
        $meta_data = MetaData::get($lang, 'home');
        
        MetaHelper::setTitle($meta_data['title']);
        MetaHelper::setDescription($meta_data['description']);
        
        return Store::setState($lang, $state);
    //</editor-fold>
    }
    
    /**
     * privacy_policy
     *
     * @access public           
     * @param  
     * @return array
    */
    public static function privacyPolicy($lang) {
    //<editor-fold defaultstate="collapsed" desc="privacy_policy"> 

        $content = array_merge(self::getCommonContent(), [
           
        ]);
        
        $collections = array_merge(self::getCommonCollections(), [
            'privacy_policy' => [
                'results_per_page' => 'all'
            ]
        ]);
      
        $state = self::getCommonState($lang);
        
        $data = Data::get($lang, [
            'content' => $content,
            'collections' => $collections
        ]);
        
        $state = array_merge($state, $data);
          
        $state['Menu'] = ['current' => 'privacy_policy'];

        $state['Page'] = [];        
        $state['Page']['current'] = 'privacy_policy';
        
        $meta_data = MetaData::get($lang, 'privacy_policy');
        
        MetaHelper::setTitle($meta_data['title']);
        MetaHelper::setDescription($meta_data['description']);
        
        return Store::setState($lang, $state);
    //</editor-fold>
    }
}