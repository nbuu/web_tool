// 搜索框关键词建议（百度）：防抖 + 输入法兼容 + 安全的 DOM 渲染
(function ($) {
    var MAX_TIPS = 8;
    var DEBOUNCE = 200;

    function bindInput($input) {
        if (!$input.length) return;
        $input = $input.first();
        var $form = $input.closest('form');
        var $tips = $form.closest('#search').find('.search-smart-tips');
        var $list = $tips.find('ul');
        if (!$form.length || !$tips.length || !$list.length) return;

        var timer = null;
        var reqId = 0;
        var composing = false;
        var activeIndex = -1;
        var words = [];

        function hide() {
            activeIndex = -1;
            words = [];
            $tips.hide();
            $list.empty();
        }

        function highlight(index) {
            if (!words.length) return;
            if (index < 0) index = words.length - 1;
            if (index >= words.length) index = 0;
            activeIndex = index;
            $list.children('li').removeClass('current').eq(index).addClass('current');
            $input.val(words[index]);
        }

        function submitWord(word) {
            $input.val(word);
            hide();
            $form.trigger('submit');
        }

        function render(list) {
            $list.empty();
            words = [];
            activeIndex = -1;
            for (var i = 0; i < list.length && words.length < MAX_TIPS; i++) {
                var text = typeof list[i] === 'string' ? list[i].replace(/^\s+|\s+$/g, '') : '';
                if (!text) continue;
                var $li = $('<li></li>').attr('data-word', text);
                $li.append($('<span></span>').text(words.length + 1));
                $li.append(document.createTextNode(text));
                $list.append($li);
                words.push(text);
            }
            if (!words.length) {
                $tips.hide();
                return;
            }
            $list.children('li').find('span').each(function (index) {
                if (index === 0) $(this).css({ color: '#fff', background: '#f54545' });
                else if (index === 1) $(this).css({ color: '#fff', background: '#ff8547' });
                else if (index === 2) $(this).css({ color: '#fff', background: '#ffac38' });
            });
            $tips.show();
        }

        function fetchTips(keyword) {
            var id = ++reqId;
            var kw = String(keyword || '').replace(/^\s+|\s+$/g, '');
            if (!kw) {
                hide();
                return;
            }
            $.ajax({
                url: 'https://suggestion.baidu.com/su',
                data: { wd: kw },
                dataType: 'jsonp',
                jsonp: 'cb',
                cache: false,
                timeout: 5000,
                success: function (res) {
                    if (id !== reqId) return;
                    render(res && $.isArray(res.s) ? res.s : []);
                },
                error: function () {
                    if (id === reqId) hide();
                }
            });
        }

        function scheduleFetch() {
            clearTimeout(timer);
            timer = setTimeout(function () {
                fetchTips($input.val());
            }, DEBOUNCE);
        }

        $input.on('compositionstart', function () {
            composing = true;
            clearTimeout(timer);
        });
        $input.on('compositionend', function () {
            composing = false;
            scheduleFetch();
        });
        $input.on('input', function () {
            if (composing) return;
            scheduleFetch();
        });
        $input.on('keydown', function (e) {
            if (e.isComposing || composing || e.keyCode === 229) return;
            if (e.keyCode === 40) {
                if (words.length) { e.preventDefault(); highlight(activeIndex + 1); }
            } else if (e.keyCode === 38) {
                if (words.length) { e.preventDefault(); highlight(activeIndex - 1); }
            } else if (e.keyCode === 27) {
                hide();
            } else if (e.keyCode === 13) {
                if (activeIndex >= 0 && words[activeIndex]) {
                    e.preventDefault();
                    submitWord(words[activeIndex]);
                }
            }
        });
        $list.on('mousedown', 'li', function (e) {
            e.preventDefault();
        });
        $list.on('click', 'li', function () {
            submitWord($(this).attr('data-word'));
        });
        $input.on('blur', function () {
            setTimeout(function () {
                if (document.activeElement !== $input[0]) hide();
            }, 150);
        });
        $(document).on('click', function (e) {
            if (!$(e.target).closest('#search').length) hide();
        });
    }

    $(function () {
        bindInput($('#search-text'));
        bindInput($('#m_search-text'));
    });
})(jQuery);