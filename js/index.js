

$(document).ready(function() {
	
	// ============================================================
    // 功能一：點擊下方印章，畫面回到最上方，且對應建築地圖標記閃爍 3 次
    // ============================================================
    $('.seal-btn').on('click', function() {
        // 1. 取得目標地圖標記的 ID（例如 #map-1）
        var targetId = $(this).data('target-map');
        var $targetElement = $(targetId);
        
        // 2. 不管按哪一個，畫面一律平滑捲動回到最上方（位置 0）
        $('html, body').animate({
            scrollTop: 0
        }, 800, function() {
            // 3. 滾動到最上方完成後，觸發地圖圖片的「放大發光閃爍」效果
            if ($targetElement.length) {
                // 先移除可能殘留的 class（預防使用者連續快速點擊）
                $targetElement.removeClass('map-marker-flash');
                
                // 強制瀏覽器重繪動畫，確保每次點擊都有動畫
                void $targetElement[0].offsetWidth; 
                
                // 加上閃爍 class
                $targetElement.addClass('map-marker-flash');
                
                // 4. 動畫結束後（0.8秒 * 3次 = 2400毫秒）自動移除 class
                setTimeout(function() {
                    $targetElement.removeClass('map-marker-flash');
                }, 2400);
            }
        });
    });
    
    // 原本「點擊下方印章回到最上方」的 code 保留不變 ...

    // ================= 修改：點擊 Modal 裡的集章按鈕（抵達後才蓋章） =================
    $('.stamp-btn').on('click', function() {
        var $btn = $(this);
        // 1. 取得對應的印章圖片 ID
        var sealId = $btn.data('target-seal');
        var $sealImg = $(sealId);

        if ($sealImg.length) {
            // 2. 先把 Modal 裡的按鈕變成「已成功集章」並禁用
            $btn.removeClass('btn-warning')
                .addClass('btn-success disabled')
                .html('<i class="fas fa-check mr-2"></i> 已成功集章')
                .attr('disabled', true);

            // 3. 立即關閉當前的 Modal 視窗
            $btn.closest('.modal').modal('hide');

            // 4. 當 Modal 完全隱藏（黑布退去）後，開始滑動畫面
            $btn.closest('.modal').one('hidden.bs.modal', function () {
                // 計算印章在網頁上的位置，並往上留 150 像素讓它靠中
                var sealOffset = $sealImg.offset().top - 150;
                
                // 5. 畫面平滑捲動到暗色印章的位置
                $('html, body').animate({
                    scrollTop: sealOffset
                }, 800, function() {
                    
                    // 🌟 這裡代表「已經滑到印章位置了」才執行以下動作：
                    
                    // 6. 取得彩色圖片的路徑並切換圖片
                    var activeImgSrc = $sealImg.data('active-src');
                    $sealImg.attr('src', activeImgSrc);

                    // 7. 觸發放大彈跳與發光的 CSS 動畫
                    $sealImg.addClass('stamped-animation');
                    
                });
            });
        }
    });
});

// 如果你想精準滾動到地圖的頂部（把原本的 scrollTop: 0 改成這樣）：
scrollTop: $('.map-container').offset().top - 20





