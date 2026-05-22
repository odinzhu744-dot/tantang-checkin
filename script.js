/* ============================================
   嘆嘆手作糖水铺｜探店打卡中心 - 交互脚本
   v3: 随机文案池 + 小红书弹窗+图片选择 + 抖音引导页
   ============================================ */

(function () {
  'use strict';

  // ==========================================
  // 随机文案池 v2 — 多口吻结构，降低AI感/模板感
  // ==========================================
  var COPY_POOL = {
    // 标题池：混合5种口吻，避免开头千篇一律
    titles: [
      // ① 探店口吻
      '台山终于有这种氛围感糖水店了',
      '这种店在台山真的不多见',
      '来台山千万别错过这家',
      '开在台山的宝藏小铺被我发现了',
      '小城市竟然也有这种质感的店',
      '台山新开的这家糖水店有点东西',
      '被朋友安利来的 果然没踩雷',
      // ② 生活感口吻
      '最近晚上总想来这里坐坐',
      '下班后最想待的地方就是这',
      '散步路过又忍不住进来了',
      '已经是这周第三次了',
      '每次来都舍不得走',
      '习惯了下班绕过来喝一碗',
      '住在这附近也太幸福了吧',
      // ③ 女生聊天口吻
      '谁懂这种小店的杀伤力啊',
      '真的好想大城市才有的那种店',
      '拉闺蜜来被夸了一整晚',
      '这种店我能反复来一百次',
      '拍了一百张根本停不下来',
      '姐妹们这家店必须冲',
      '坐进来就不想走了怎么办',
      // ④ 小城市情绪口吻
      '台山终于开始有氛围感了',
      '小城市也在慢慢变温柔',
      '以前觉得这种店只有大城市才有',
      '小城生活原来也可以这样',
      '在台山待久了才发现这种好店',
      '住小城市的好处就是能慢慢逛',
      '小城也需要这种让人想待着的地方',
      // ⑤ 夜晚情绪口吻
      '晚上吹风喝糖水也太舒服了吧',
      '这种天就该来碗冰的',
      '夜风+糖水等于完美夏天',
      '晚上来坐坐整个人都安静了',
      '睡前一碗糖水好像睡更香',
      '带着晚风的味道回家',
      '台山的夜晚终于有地方可以坐了'
    ],

    // 短文案池：真实生活表达，减少高频重复词
    sentences: [
      // 下班场景
      '下班绕过来喝一碗 整个人都回来了',
      '加班完来这里坐了一会 瞬间回血',
      '结束一天的最好方式就是来碗糖水',
      // 闺蜜约会
      '闺蜜说这家好看 我说好喝的',
      '拉着朋友来 结果她比我还兴奋',
      '两个人的下午茶不需要理由',
      // 一个人发呆
      '坐窗边发呆看街上的人 好惬意',
      '点了一碗坐了一下午 没人催',
      '一个人来也不尴尬 很适合放空',
      '适合什么也不干就坐着',
      // 夏天晚风
      '晚风刚好 糖水刚好',
      '冰的太适合这种天气了',
      '坐在门口吹风 不想走了',
      '夏天的夜晚和糖水最配',
      // 随手拍照
      '装修好好看 随手拍都像杂志',
      '门头就很好看 拍了半天',
      '碗也好看 勺也好看 都想带走',
      '随便一个角落都出片',
      // 散步路过
      '散步走过来刚好消消食',
      '路过看到门口好好看就进来了',
      '走路过来喝一碗 走路回去刚刚好',
      // 情绪治愈
      '环境温柔灯光也温柔',
      '不像糖水铺 更像一家小客厅',
      '一碗糖水的时间 刚好够放空',
      '来了就舍不得走的那种',
      '窝在角落里刷手机 很舒服的下午',
      // 城市慢生活
      '新中式加日式的混搭 有点东西',
      '碗底还有惊喜 料很足',
      '果肉新鲜看得见 品质在线',
      '坐了一下午 什么都没干 但很开心',
      '每碗都是现做的 喝得到手作的诚意',
      '带了妈妈来 她也觉得好看'
    ],

    // 标签池：固定核心 + 随机氛围
    coreTags: [
      '#台山探店',
      '#台山糖水',
      '#嘆嘆手作糖水铺'
    ],
    vibeTags: [
      '#台山约会',
      '#氛围感小店',
      '#小城慢生活',
      '#台山松弛感',
      '#拍照打卡',
      '#夏日甜品',
      '#新中式糖水',
      '#晚上好去处',
      '#宝藏糖水铺',
      '#手作糖水',
      '#台山生活',
      '#冰品控'
    ]
  };

  // 抖音随机文案池 — 更短更情绪化，适合视频字幕
  var DOUYIN_COPY_POOL = {
    lines: [
      '台山终于有这种小店了',
      '晚上来这里真的太舒服了',
      '最近总想来这里待一会',
      '吹晚风喝糖水也太幸福了吧',
      '这种店开到台山了我太开心了',
      '下班后的快乐是糖水给的',
      '一个人来也很舒服的小店',
      '带闺蜜来她直接爱上',
      '小城市也有好店啊',
      '今晚的糖水很甜 风也很温柔',
      '走路过来喝一碗 走路回去消消食',
      '这种天气就该来碗糖水',
      '不想回家就想在这坐着',
      '台山的夜晚终于有点意思了',
      '坐在门口发呆就很开心',
      '点了一碗又一碗 根本停不下来',
      '夏夜糖水店是治愈的',
      '这种小店才是我想要的台山',
      '适合一个人发呆 也适合两个人聊天',
      '来了就不想走的那种'
    ],
    tags: [
      '#台山探店',
      '#台山糖水',
      '#台山打卡',
      '#台山生活',
      '#台山约会',
      '#晚上好去处',
      '#小城慢生活',
      '#糖水铺',
      '#氛围感小店'
    ]
  };

  // 随机选取数组中的元素（不重复）
  function randomPick(arr, count) {
    var shuffled = arr.slice();
    for (var i = shuffled.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = tmp;
    }
    return shuffled.slice(0, count);
  }

  function randomOne(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // 生成随机完整文案：店名 + 标题 + 短句 + 标签（3核心+3~5氛围）
  function generateRandomCopy() {
    var shopName = '嘆嘆手作糖水铺';
    var title = randomOne(COPY_POOL.titles);
    var sentence1 = randomOne(COPY_POOL.sentences);
    var sentence2 = randomOne(COPY_POOL.sentences);
    // 确保两句话不同
    while (sentence2 === sentence1 && COPY_POOL.sentences.length > 1) {
      sentence2 = randomOne(COPY_POOL.sentences);
    }
    // 固定3个核心tag + 随机3~5个氛围tag
    var vibeCount = 3 + Math.floor(Math.random() * 3); // 3-5
    var selectedVibeTags = randomPick(COPY_POOL.vibeTags, vibeCount);
    var selectedTags = COPY_POOL.coreTags.concat(selectedVibeTags);

    var text = shopName + '\n\n' + title + '\n' + sentence1 + '\n' + sentence2 + '\n\n' + selectedTags.join(' ');
    return text;
  }

  // 生成随机标题+短句（用于文案卡片动态刷新）
  function generateRandomShortCopy() {
    var title = randomOne(COPY_POOL.titles);
    var sentence = randomOne(COPY_POOL.sentences);
    var vibeCount = 3 + Math.floor(Math.random() * 3); // 3-5
    var selectedVibeTags = randomPick(COPY_POOL.vibeTags, vibeCount);
    var selectedTags = COPY_POOL.coreTags.concat(selectedVibeTags);
    return {
      title: title,
      sentence: sentence,
      tags: selectedTags
    };
  }

  // 生成抖音随机文案：短句 + 店名 + 2~3个tag
  function generateDouyinCopy() {
    var shopName = '嘆嘆手作糖水铺';
    var line = randomOne(DOUYIN_COPY_POOL.lines);
    var tagCount = 2 + Math.floor(Math.random() * 2); // 2-3
    var selectedTags = randomPick(DOUYIN_COPY_POOL.tags, tagCount);
    var text = line + '\n\n' + shopName + '\n\n' + selectedTags.join(' ');
    return text;
  }

  // ==========================================
  // 平台配置
  // ==========================================
  var DEFAULT_CONFIG = {
    xhsKeyword: '嘆嘆手作糖水铺',
    xhsCopy: '',
    douyinQrPath: 'assets/douyin-qrcode.jpg',
    douyinCopy: '',
    dpKeyword: '嘆嘆手作糖水铺',
    dpCopy: ''
  };

  function loadConfig() {
    try {
      var saved = localStorage.getItem('tt_config');
      if (saved) {
        var parsed = JSON.parse(saved);
        var merged = {};
        for (var key in DEFAULT_CONFIG) {
          merged[key] = parsed.hasOwnProperty(key) ? parsed[key] : DEFAULT_CONFIG[key];
        }
        return merged;
      }
    } catch (e) { /* ignore */ }
    var copy = {};
    for (var k in DEFAULT_CONFIG) { copy[k] = DEFAULT_CONFIG[k]; }
    return copy;
  }

  function saveConfig(config) {
    try {
      localStorage.setItem('tt_config', JSON.stringify(config));
    } catch (e) { /* ignore */ }
  }

  var config = loadConfig();

  // ==========================================
  // Toast 提示
  // ==========================================
  var toastTimer = null;

  function showToast(message, duration) {
    duration = duration || 2000;
    var toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, duration);
  }

  window.showToast = showToast;

  // ==========================================
  // 剪贴板复制（iOS/Android 兼容）
  // ==========================================
  function copyToClipboard(text) {
    return new Promise(function (resolve) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () {
          resolve(true);
        }).catch(function () {
          resolve(fallbackCopy(text));
        });
      } else {
        resolve(fallbackCopy(text));
      }
    });
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);

    var range = document.createRange();
    range.selectNodeContents(textarea);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    textarea.setSelectionRange(0, text.length);

    var success = false;
    try {
      success = document.execCommand('copy');
    } catch (e) { /* ignore */ }

    selection.removeAllRanges();
    document.body.removeChild(textarea);
    return success;
  }

  // ==========================================
  // 弹窗公共：锁定/解锁滚动（iOS 穿透修复）
  // ==========================================
  function lockScroll() {
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
  }

  function unlockScroll() {
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.width = '';
  }

  // ==========================================
  // 平台按钮核心逻辑
  // ==========================================
  function handlePlatformClick(platform) {
    if (platform === 'xiaohongshu') {
      handleXhsClick();
    } else if (platform === 'douyin') {
      handleDouyinClick();
    } else if (platform === 'dianping') {
      handleDpClick();
    }
  }

  // ---- 小红书：复制随机文案 → 弹窗引导 ----
  function handleXhsClick() {
    var copyText = generateRandomCopy();
    copyToClipboard(copyText).then(function (success) {
      if (success) {
        showXhsModal(copyText);
      } else {
        showToast('复制失败，请重试', 2500);
      }
    });
  }

  // ---- 大众点评：复制店名 → 提示 ----
  function handleDpClick() {
    var shopName = '嘆嘆手作糖水铺';
    copyToClipboard(shopName).then(function (success) {
      if (success) {
        showToast('店名已复制，请打开大众点评发布探店内容', 3500);
      } else {
        showToast('请手动复制店名：' + shopName, 3500);
      }
    });
  }

  // ---- 抖音：显示引导页 ----
  function handleDouyinClick() {
    showDouyinGuideModal();
  }

  // ==========================================
  // 小红书弹窗
  // ==========================================
  function showXhsModal(copiedText) {
    var modal = document.getElementById('xhs-modal');
    var previewEl = document.getElementById('xhs-copy-preview');
    if (!modal) return;
    if (previewEl) {
      // 展示复制的内容预览
      previewEl.textContent = copiedText;
    }
    modal.classList.add('active');
    lockScroll();
  }

  function hideXhsModal() {
    var modal = document.getElementById('xhs-modal');
    if (modal) {
      modal.classList.remove('active');
      unlockScroll();
    }
  }

  // ==========================================
  // 小红书图片选择页（全屏覆盖）
  // ==========================================
  function showXhsGallery() {
    var gallery = document.getElementById('xhs-gallery');
    if (gallery) {
      gallery.classList.add('active');
      lockScroll();
    }
  }

  function hideXhsGallery() {
    var gallery = document.getElementById('xhs-gallery');
    if (gallery) {
      gallery.classList.remove('active');
      unlockScroll();
    }
  }

  // 图片放大查看
  function showLightbox(src) {
    var lb = document.getElementById('lightbox-overlay');
    var lbImg = document.getElementById('lightbox-img');
    if (!lb || !lbImg) return;
    lbImg.src = src;
    lb.classList.add('active');
    lockScroll();
  }

  function hideLightbox() {
    var lb = document.getElementById('lightbox-overlay');
    if (lb) {
      lb.classList.remove('active');
      unlockScroll();
    }
  }

  // 长按保存图片
  function setupLongPressSave(imgEl) {
    var timer = null;
    imgEl.addEventListener('touchstart', function (e) {
      timer = setTimeout(function () {
        e.preventDefault();
        // 尝试用 canvas 方式保存
        saveImageFromUrl(imgEl.src);
      }, 800);
    }, { passive: false });

    imgEl.addEventListener('touchend', function () {
      if (timer) { clearTimeout(timer); timer = null; }
    });

    imgEl.addEventListener('touchmove', function () {
      if (timer) { clearTimeout(timer); timer = null; }
    });
  }

  function saveImageFromUrl(url) {
    // 使用 fetch + blob 下载
    var a = document.createElement('a');
    a.href = url;
    a.download = 'tantang-photo.jpg';
    a.target = '_blank';

    // 尝试 fetch 方式
    if (url.indexOf('blob:') === 0 || url.indexOf('data:') === 0) {
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast('图片已保存');
      return;
    }

    // 对于相对路径图片，用 canvas 转 blob
    var img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      var canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      var ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      try {
        canvas.toBlob(function (blob) {
          if (blob) {
            var blobUrl = URL.createObjectURL(blob);
            var link = document.createElement('a');
            link.href = blobUrl;
            link.download = 'tantang-photo.jpg';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(blobUrl);
            showToast('图片已保存');
          } else {
            showToast('长按图片可保存到相册');
          }
        }, 'image/jpeg', 0.92);
      } catch (e) {
        showToast('长按图片可保存到相册');
      }
    };
    img.onerror = function () {
      showToast('长按图片可保存到相册');
    };
    img.src = url;
  }

  // ==========================================
  // 抖音引导弹窗
  // ==========================================
  function showDouyinGuideModal() {
    var modal = document.getElementById('douyin-guide-modal');
    if (modal) {
      modal.classList.add('active');
      lockScroll();
    }
  }

  function hideDouyinGuideModal() {
    var modal = document.getElementById('douyin-guide-modal');
    if (modal) {
      modal.classList.remove('active');
      unlockScroll();
    }
  }

  // 抖音二维码弹窗
  function showDouyinQrModal() {
    var modal = document.getElementById('douyin-qr-modal');
    if (modal) {
      modal.classList.add('active');
      lockScroll();
    }
  }

  function hideDouyinQrModal() {
    var modal = document.getElementById('douyin-qr-modal');
    if (modal) {
      modal.classList.remove('active');
      unlockScroll();
    }
  }

  // ==========================================
  // 推荐文案卡片的复制
  // ==========================================
  function onCopySuccess(btn) {
    var originalHTML = btn.innerHTML;
    btn.classList.add('copied');
    btn.innerHTML = '<span class="btn-icon">&#10003;</span> 已复制';
    setTimeout(function () {
      btn.classList.remove('copied');
      btn.innerHTML = originalHTML;
    }, 2000);
  }

  // ==========================================
  // DOM Ready
  // ==========================================
  document.addEventListener('DOMContentLoaded', function () {

    // ==========================================
    // 推荐文案卡片 - 页面加载时随机填充
    // ==========================================
    var copyCards = document.querySelectorAll('.copy-card');
    copyCards.forEach(function (card) {
      var textEl = card.querySelector('.copy-card-text');
      var tagsEl = card.querySelector('.copy-card-tags');
      if (textEl && tagsEl) {
        var rc = generateRandomShortCopy();
        textEl.textContent = rc.title + '\n' + rc.sentence;
        tagsEl.innerHTML = '';
        rc.tags.forEach(function (tag) {
          var span = document.createElement('span');
          span.className = 'hashtag';
          span.textContent = tag;
          tagsEl.appendChild(span);
        });
      }
    });

    // ==========================================
    // 滚动进入动画
    // ==========================================
    var scrollObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          scrollObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
      scrollObserver.observe(el);
    });

    // ==========================================
    // Hero CTA 平滑滚动
    // ==========================================
    var heroCta = document.getElementById('hero-cta');
    if (heroCta) {
      heroCta.addEventListener('click', function () {
        var target = document.getElementById('platform-section');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    // ==========================================
    // 平台按钮
    // ==========================================
    document.querySelectorAll('.platform-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var platform = this.getAttribute('data-platform');
        if (platform) {
          handlePlatformClick(platform);
        }
      });
    });

    // ==========================================
    // 一键复制文案（文案卡片）
    // ==========================================
    document.querySelectorAll('.copy-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.copy-card');
        if (!card) return;

        var textEl = card.querySelector('.copy-card-text');
        var tagsEl = card.querySelector('.copy-card-tags');

        var fullText = textEl.textContent.trim();
        if (tagsEl) {
          var tags = Array.prototype.map.call(
            tagsEl.querySelectorAll('.hashtag'),
            function (t) { return t.textContent.trim(); }
          ).join(' ');
          if (tags) {
            fullText += '\n' + tags;
          }
        }

        copyToClipboard(fullText).then(function (success) {
          if (success) {
            onCopySuccess(btn);
            showToast('文案已复制，快去发布吧~');
          } else {
            showToast('复制失败，请长按文案手动复制');
          }
        });
      });
    });

    // ==========================================
    // 图片上传
    // ==========================================
    var uploadArea = document.getElementById('upload-area');
    var fileInput = document.getElementById('file-input');
    var uploadPreview = document.getElementById('upload-preview');
    var uploadPlaceholder = document.getElementById('upload-placeholder');
    var previewImg = document.getElementById('preview-img');
    var fileNameEl = document.getElementById('file-name');
    var changeFileBtn = document.getElementById('change-file-btn');
    var submitBtn = document.getElementById('submit-btn');

    if (uploadArea && fileInput) {
      uploadArea.addEventListener('click', function (e) {
        if (changeFileBtn && changeFileBtn.contains(e.target)) {
          e.stopPropagation();
          fileInput.click();
          return;
        }
        if (!uploadArea.classList.contains('has-file')) {
          fileInput.click();
        }
      });

      uploadArea.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          fileInput.click();
        }
      });

      fileInput.addEventListener('change', function () {
        var file = this.files && this.files[0];
        if (file) {
          handleFile(file);
        }
      });

      uploadArea.addEventListener('dragover', function (e) {
        e.preventDefault();
      });

      uploadArea.addEventListener('drop', function (e) {
        e.preventDefault();
        var file = e.dataTransfer.files && e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
          handleFile(file);
        } else {
          showToast('请上传图片文件');
        }
      });
    }

    function handleFile(file) {
      if (file.size > 10 * 1024 * 1024) {
        showToast('图片不能超过 10MB');
        return;
      }

      var reader = new FileReader();
      reader.onload = function (e) {
        if (previewImg) {
          previewImg.src = e.target.result;
        }
        if (fileNameEl) {
          fileNameEl.textContent = file.name;
        }
        if (uploadPreview) {
          uploadPreview.classList.add('active');
        }
        if (uploadPlaceholder) {
          uploadPlaceholder.style.display = 'none';
        }
        if (uploadArea) {
          uploadArea.classList.add('has-file');
        }
        if (submitBtn) {
          submitBtn.disabled = false;
        }
      };
      reader.readAsDataURL(file);
    }

    // ==========================================
    // 提交截图
    // ==========================================
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        if (!fileInput || !fileInput.files || !fileInput.files[0]) {
          showToast('请先上传截图');
          return;
        }

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="btn-icon">&#8987;</span> 提交中...';

        setTimeout(function () {
          showSuccessModal();
          submitBtn.innerHTML = '<span class="btn-icon">&#10003;</span> 已提交';
        }, 1200);
      });
    }

    // ==========================================
    // 成功弹窗
    // ==========================================
    function showSuccessModal() {
      var modal = document.getElementById('success-modal');
      if (modal) {
        modal.classList.add('active');
        lockScroll();
        generateQRCode();
      }
    }

    function hideSuccessModal() {
      var modal = document.getElementById('success-modal');
      if (modal) {
        modal.classList.remove('active');
        unlockScroll();
      }
    }

    var closeModalBtn = document.getElementById('close-modal');
    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', hideSuccessModal);
    }

    var successModal = document.getElementById('success-modal');
    if (successModal) {
      successModal.addEventListener('click', function (e) {
        if (e.target === successModal) {
          hideSuccessModal();
        }
      });
    }

    // ==========================================
    // 小红书弹窗事件绑定
    // ==========================================
    var xhsModal = document.getElementById('xhs-modal');
    if (xhsModal) {
      // 点击遮罩关闭
      xhsModal.addEventListener('click', function (e) {
        if (e.target === xhsModal) {
          hideXhsModal();
        }
      });
    }

    // "我自己拍" 按钮
    var xhsSelfBtn = document.getElementById('xhs-self-btn');
    if (xhsSelfBtn) {
      xhsSelfBtn.addEventListener('click', function () {
        hideXhsModal();
        showToast('文案已复制，请打开小红书发布吧~', 3000);
      });
    }

    // "使用店铺图片" 按钮
    var xhsGalleryBtn = document.getElementById('xhs-gallery-btn');
    if (xhsGalleryBtn) {
      xhsGalleryBtn.addEventListener('click', function () {
        hideXhsModal();
        showXhsGallery();
      });
    }

    // 图片选择页 - 返回按钮
    var xhsGalleryClose = document.getElementById('xhs-gallery-close');
    if (xhsGalleryClose) {
      xhsGalleryClose.addEventListener('click', function () {
        hideXhsGallery();
      });
    }

    // 图片选择页 - 点击图片放大
    var galleryImages = document.querySelectorAll('.gallery-grid img');
    galleryImages.forEach(function (img) {
      // 点击放大
      img.addEventListener('click', function () {
        showLightbox(this.src);
      });
      // 长按保存
      setupLongPressSave(img);
    });

    // Lightbox 关闭
    var lightboxOverlay = document.getElementById('lightbox-overlay');
    if (lightboxOverlay) {
      lightboxOverlay.addEventListener('click', function (e) {
        if (e.target === lightboxOverlay || e.target.id === 'lightbox-close-btn') {
          hideLightbox();
        }
      });
    }
    var lightboxCloseBtn = document.getElementById('lightbox-close-btn');
    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener('click', hideLightbox);
    }

    // ==========================================
    // 抖音引导弹窗事件绑定
    // ==========================================
    var douyinGuideModal = document.getElementById('douyin-guide-modal');
    if (douyinGuideModal) {
      douyinGuideModal.addEventListener('click', function (e) {
        if (e.target === douyinGuideModal) {
          hideDouyinGuideModal();
        }
      });
    }

    // "进入抖音打卡" 按钮
    var douyinEnterBtn = document.getElementById('douyin-enter-btn');
    if (douyinEnterBtn) {
      douyinEnterBtn.addEventListener('click', function () {
        hideDouyinGuideModal();
        showDouyinQrModal();
      });
    }

    // "暂不打卡" 按钮
    var douyinCancelBtn = document.getElementById('douyin-guide-cancel');
    if (douyinCancelBtn) {
      douyinCancelBtn.addEventListener('click', function () {
        hideDouyinGuideModal();
      });
    }

    // 抖音二维码弹窗
    var douyinQrModal = document.getElementById('douyin-qr-modal');
    if (douyinQrModal) {
      douyinQrModal.addEventListener('click', function (e) {
        if (e.target === douyinQrModal) {
          hideDouyinQrModal();
        }
      });
    }

    // 抖音复制文案按钮
    var douyinCopyBtn = document.getElementById('douyin-copy-btn');
    if (douyinCopyBtn) {
      douyinCopyBtn.addEventListener('click', function () {
        var dyCopy = generateDouyinCopy();
        copyToClipboard(dyCopy).then(function (success) {
          if (success) {
            douyinCopyBtn.textContent = '文案已复制';
            douyinCopyBtn.style.background = '#A1887F';
            showToast('文案已复制，可粘贴到抖音发布', 3000);
            setTimeout(function () {
              douyinCopyBtn.textContent = '复制打卡文案';
              douyinCopyBtn.style.background = '';
            }, 2500);
          }
        });
      });
    }

    // 抖音二维码弹窗 - 返回按钮
    var douyinQrBack = document.getElementById('douyin-qr-back');
    if (douyinQrBack) {
      douyinQrBack.addEventListener('click', function () {
        hideDouyinQrModal();
      });
    }

    // ==========================================
    // QR Code 生成（轻量纯JS实现）
    // ==========================================
    function generateQRCode() {
      var canvas = document.getElementById('success-qr-canvas');
      if (!canvas) return;
      var ctx = canvas.getContext('2d');
      var url = window.location.href;
      var qr = QRCodeImpl.generate(url);
      var size = 140;
      var modules = qr.length;
      var cellSize = size / modules;

      canvas.width = size;
      canvas.height = size;

      ctx.fillStyle = '#FFF8F0';
      ctx.fillRect(0, 0, size, size);

      ctx.fillStyle = '#5D4037';
      for (var r = 0; r < modules; r++) {
        for (var c = 0; c < modules; c++) {
          if (qr[r][c]) {
            var x = c * cellSize;
            var y = r * cellSize;
            var s = cellSize * 0.88;
            var offset = (cellSize - s) / 2;
            var rad = Math.max(1, s * 0.2);
            roundRect(ctx, x + offset, y + offset, s, s, rad);
          }
        }
      }
    }

    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      ctx.fill();
    }

    /**
     * Minimal QR Code generator (Version 1-10, ECC L/M)
     */
    var QRCodeImpl = (function () {
      var EXP = new Uint8Array(512);
      var LOG = new Uint8Array(256);
      (function () {
        var x = 1;
        for (var i = 0; i < 255; i++) {
          EXP[i] = x;
          LOG[x] = i;
          x = (x << 1) ^ (x & 128 ? 0x11d : 0);
        }
        for (var i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
      })();

      function gfMul(a, b) { return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]; }

      var GEN = [];
      (function () {
        for (var d = 0; d <= 30; d++) {
          var g = [1];
          for (var i = 0; i < d; i++) {
            var ng = new Array(g.length + 1).fill(0);
            for (var j = 0; j < g.length; j++) {
              ng[j] ^= g[j];
              ng[j + 1] ^= gfMul(g[j], EXP[i]);
            }
            g = ng;
          }
          GEN[d] = g;
        }
      })();

      var EC_TABLE = [null, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18];
      var DATA_CODEWORDS = [null, 19, 34, 55, 80, 108, 136, 156, 194, 232, 274];
      var TOTAL_CODEWORDS = [null, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346];

      function getAlphaNum(ch) {
        if (ch >= 48 && ch <= 57) return ch - 48;
        if (ch >= 65 && ch <= 90) return ch - 55;
        if (ch === 32) return 36;
        if (ch === 36) return 37;
        if (ch === 37) return 38;
        if (ch === 42) return 39;
        if (ch === 43) return 40;
        if (ch === 45) return 41;
        if (ch === 46) return 42;
        if (ch === 47) return 43;
        if (ch === 58) return 44;
        return -1;
      }

      function isAlphanumeric(text) {
        for (var i = 0; i < text.length; i++) {
          if (getAlphaNum(text.charCodeAt(i)) < 0) return false;
        }
        return true;
      }

      function byteToBits(arr) {
        var bits = [];
        for (var i = 0; i < arr.length; i++) {
          for (var b = 7; b >= 0; b--) {
            bits.push((arr[i] >> b) & 1);
          }
        }
        return bits;
      }

      function bitsToBytes(bits) {
        var bytes = [];
        for (var i = 0; i + 7 < bits.length; i += 8) {
          var v = 0;
          for (var b = 0; b < 8; b++) v = (v << 1) | (bits[i + b] || 0);
          bytes.push(v);
        }
        return bytes;
      }

      function reedSolomon(data, nsym) {
        var gen = GEN[nsym];
        var out = new Uint8Array(data.length + nsym);
        out.set(data);
        for (var i = 0; i < data.length; i++) {
          var coef = out[i];
          if (coef !== 0) {
            for (var j = 0; j < gen.length; j++) {
              out[i + j] ^= gfMul(gen[j], coef);
            }
          }
        }
        return out.slice(data.length);
      }

      function generate(text) {
        var bytes = [];
        for (var i = 0; i < text.length; i++) {
          var code = text.charCodeAt(i);
          if (code < 0x80) bytes.push(code);
          else if (code < 0x800) { bytes.push(0xc0 | (code >> 6)); bytes.push(0x80 | (code & 0x3f)); }
          else if (code >= 0xd800 && code <= 0xdbff) {
            var hi = code, lo = text.charCodeAt(++i);
            var cp = ((hi - 0xd800) << 10) + (lo - 0xdc00) + 0x10000;
            bytes.push(0xf0 | (cp >> 18)); bytes.push(0x80 | ((cp >> 12) & 0x3f));
            bytes.push(0x80 | ((cp >> 6) & 0x3f)); bytes.push(0x80 | (cp & 0x3f));
          } else { bytes.push(0xe0 | (code >> 12)); bytes.push(0x80 | ((code >> 6) & 0x3f)); bytes.push(0x80 | (code & 0x3f)); }
        }

        var version = 1;
        var dataCap = DATA_CODEWORDS[version] - 2;
        while (version <= 10 && bytes.length > dataCap) {
          version++;
          dataCap = DATA_CODEWORDS[version] - (version <= 9 ? 2 : 3);
        }
        if (version > 10) version = 10;

        var bits = [];
        bits.push(0, 1, 0, 0);
        var ccBits = version <= 9 ? 8 : 16;
        for (var b = ccBits - 1; b >= 0; b--) bits.push((bytes.length >> b) & 1);
        var dataBits = byteToBits(bytes);
        bits = bits.concat(dataBits);
        var maxBits = DATA_CODEWORDS[version] * 8;
        var termLen = Math.min(4, maxBits - bits.length);
        for (var i = 0; i < termLen; i++) bits.push(0);
        while (bits.length % 8 !== 0) bits.push(0);
        var padBytes = [0xec, 0x11];
        var padIdx = 0;
        while (bits.length < maxBits) {
          var pb = padBytes[padIdx % 2];
          for (var b = 7; b >= 0; b--) bits.push((pb >> b) & 1);
          padIdx++;
        }

        var dataBytes = bitsToBytes(bits);
        var ecCount = EC_TABLE[version];
        var ecBytes = reedSolomon(new Uint8Array(dataBytes), ecCount);
        var finalData = [].concat(dataBytes, Array.from(ecBytes));

        var size = version * 4 + 17;
        var matrix = [];
        var reserved = [];
        for (var r = 0; r < size; r++) {
          matrix[r] = new Array(size).fill(false);
          reserved[r] = new Array(size).fill(false);
        }

        function setFinderPattern(row, col) {
          for (var dr = -1; dr <= 7; dr++) {
            for (var dc = -1; dc <= 7; dc++) {
              var r2 = row + dr, c2 = col + dc;
              if (r2 < 0 || r2 >= size || c2 < 0 || c2 >= size) continue;
              var black = (dr >= 0 && dr <= 6 && (dc === 0 || dc === 6)) ||
                          (dc >= 0 && dc <= 6 && (dr === 0 || dr === 6)) ||
                          (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4);
              matrix[r2][c2] = black;
              reserved[r2][c2] = true;
            }
          }
        }
        setFinderPattern(0, 0);
        setFinderPattern(0, size - 7);
        setFinderPattern(size - 7, 0);

        if (version >= 2) {
          var alignPos = getAlignmentPositions(version, size);
          for (var ai = 0; ai < alignPos.length; ai++) {
            for (var aj = 0; aj < alignPos.length; aj++) {
              var ar = alignPos[ai], ac = alignPos[aj];
              if (reserved[ar][ac]) continue;
              for (var dr = -2; dr <= 2; dr++) {
                for (var dc = -2; dc <= 2; dc++) {
                  var r2 = ar + dr, c2 = ac + dc;
                  matrix[r2][c2] = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
                  reserved[r2][c2] = true;
                }
              }
            }
          }
        }

        for (var i = 8; i < size - 8; i++) {
          if (!reserved[6][i]) { matrix[6][i] = i % 2 === 0; reserved[6][i] = true; }
          if (!reserved[i][6]) { matrix[i][6] = i % 2 === 0; reserved[i][6] = true; }
        }

        matrix[size - 8][8] = true;
        reserved[size - 8][8] = true;

        for (var i = 0; i < 8; i++) {
          reserved[8][i] = true; reserved[8][size - 1 - i] = true;
          reserved[i][8] = true; reserved[size - 1 - i][8] = true;
        }
        reserved[8][8] = true;

        var bitIdx = 0;
        var upward = true;
        for (var col = size - 1; col >= 0; col -= 2) {
          if (col === 6) col = 5;
          for (var cnt = 0; cnt < size; cnt++) {
            var row = upward ? size - 1 - cnt : cnt;
            for (var dc = 0; dc <= 1; dc++) {
              var c = col - dc;
              if (c < 0 || c >= size || reserved[row][c]) continue;
              matrix[row][c] = bitIdx < finalData.length * 8 && ((finalData[Math.floor(bitIdx / 8)] >> (7 - bitIdx % 8)) & 1) === 1;
              bitIdx++;
            }
          }
          upward = !upward;
        }

        var bestMask = 0;
        var bestPenalty = Infinity;
        for (var mask = 0; mask < 8; mask++) {
          var m = copyMatrix(matrix, size);
          for (var r = 0; r < size; r++) {
            for (var c = 0; c < size; c++) {
              if (reserved[r][c]) continue;
              if (shouldMask(mask, r, c)) m[r][c] = !m[r][c];
            }
          }
          applyFormatInfo(m, size, mask, 1);
          var penalty = calcPenalty(m, size);
          if (penalty < bestPenalty) { bestPenalty = penalty; bestMask = mask; }
        }

        for (var r = 0; r < size; r++) {
          for (var c = 0; c < size; c++) {
            if (reserved[r][c]) continue;
            if (shouldMask(bestMask, r, c)) matrix[r][c] = !matrix[r][c];
          }
        }
        applyFormatInfo(matrix, size, bestMask, 1);

        return matrix;
      }

      function getAlignmentPositions(ver, size) {
        if (ver === 1) return [];
        var positions = [6];
        var step = ver === 2 ? 8 : Math.ceil((ver * 4 + 4) / (Math.floor(ver / 7) + 2)) * 2;
        var last = size - 7;
        while (positions[positions.length - 1] + step < last) {
          positions.push(positions[positions.length - 1] + step);
        }
        if (positions[positions.length - 1] !== last) positions.push(last);
        return positions;
      }

      function copyMatrix(m, size) {
        var c = [];
        for (var r = 0; r < size; r++) c[r] = m[r].slice();
        return c;
      }

      function shouldMask(mask, r, c) {
        switch (mask) {
          case 0: return (r + c) % 2 === 0;
          case 1: return r % 2 === 0;
          case 2: return c % 3 === 0;
          case 3: return (r + c) % 3 === 0;
          case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
          case 5: return (r * c) % 2 + (r * c) % 3 === 0;
          case 6: return ((r * c) % 2 + (r * c) % 3) % 2 === 0;
          case 7: return ((r * c) % 3 + (r + c) % 2) % 2 === 0;
        }
        return false;
      }

      function applyFormatInfo(matrix, size, mask, ecl) {
        var data = (ecl << 3) | mask;
        var rem = data;
        for (var i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
        var bits = ((data << 10) | rem) ^ 0x5412;

        var positions = [
          [8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],
          [7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]
        ];
        for (var i = 0; i < 15; i++) {
          var bit = (bits >> (14 - i)) & 1;
          matrix[positions[i][0]][positions[i][1]] = bit === 1;
        }

        var pos2 = [
          [size-1,8],[size-2,8],[size-3,8],[size-4,8],[size-5,8],[size-6,8],[size-7,8],
          [8,size-8],[8,size-7],[8,size-6],[8,size-5],[8,size-4],[8,size-3],[8,size-2],[8,size-1]
        ];
        for (var i = 0; i < 15; i++) {
          var bit = (bits >> (14 - i)) & 1;
          matrix[pos2[i][0]][pos2[i][1]] = bit === 1;
        }

        matrix[size - 8][8] = true;
      }

      function calcPenalty(matrix, size) {
        var penalty = 0;
        for (var r = 0; r < size; r++) {
          var count = 1;
          for (var c = 1; c < size; c++) {
            if (matrix[r][c] === matrix[r][c-1]) { count++; }
            else { if (count >= 5) penalty += count - 2; count = 1; }
          }
          if (count >= 5) penalty += count - 2;
        }
        for (var c = 0; c < size; c++) {
          var count = 1;
          for (var r = 1; r < size; r++) {
            if (matrix[r][c] === matrix[r-1][c]) { count++; }
            else { if (count >= 5) penalty += count - 2; count = 1; }
          }
          if (count >= 5) penalty += count - 2;
        }
        return penalty;
      }

      return { generate: generate };
    })();

    // ==========================================
    // 涟漪效果
    // ==========================================
    document.querySelectorAll('.hero-cta, .copy-btn, .submit-btn, .platform-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var rect = this.getBoundingClientRect();
        var ripple = document.createElement('span');
        ripple.className = 'ripple';
        var size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        this.appendChild(ripple);
        setTimeout(function () { ripple.remove(); }, 500);
      }, { passive: true });
    });

    // ==========================================
    // 图片加载失败兜底
    // ==========================================
    document.querySelectorAll('img').forEach(function (img) {
      img.addEventListener('error', function () {
        this.style.background = 'var(--beige)';
        this.alt = '图片加载失败';
      }, { once: true });
    });

    // ==========================================
    // 后台配置面板
    // ==========================================
    var configToggle = document.getElementById('config-toggle');
    var configPanel = document.getElementById('config-panel');
    var configOverlay = document.getElementById('config-overlay');
    var configSaveBtn = document.getElementById('config-save');
    var configResetBtn = document.getElementById('config-reset');

    function openConfigPanel() {
      if (!configPanel) return;
      fillConfigForm();
      configPanel.classList.add('active');
      configOverlay.classList.add('active');
      lockScroll();
    }

    function closeConfigPanel() {
      if (!configPanel) return;
      configPanel.classList.remove('active');
      configOverlay.classList.remove('active');
      unlockScroll();
    }

    function fillConfigForm() {
      var fields = ['xhsKeyword', 'xhsCopy', 'douyinQrPath', 'douyinCopy', 'dpKeyword', 'dpCopy'];
      fields.forEach(function (key) {
        var el = document.getElementById('cfg-' + key);
        if (el) {
          el.value = config[key] || '';
        }
      });
    }

    function readConfigForm() {
      var fields = ['xhsKeyword', 'xhsCopy', 'douyinQrPath', 'douyinCopy', 'dpKeyword', 'dpCopy'];
      var newConfig = {};
      fields.forEach(function (key) {
        var el = document.getElementById('cfg-' + key);
        if (el) {
          newConfig[key] = el.value;
        } else {
          newConfig[key] = config[key];
        }
      });
      return newConfig;
    }

    if (configToggle) {
      configToggle.addEventListener('click', function () {
        openConfigPanel();
      });
    }

    if (configOverlay) {
      configOverlay.addEventListener('click', closeConfigPanel);
    }

    if (configSaveBtn) {
      configSaveBtn.addEventListener('click', function () {
        var newConfig = readConfigForm();
        config = newConfig;
        saveConfig(config);
        showToast('配置已保存');
        closeConfigPanel();
      });
    }

    if (configResetBtn) {
      configResetBtn.addEventListener('click', function () {
        config = {};
        for (var k in DEFAULT_CONFIG) { config[k] = DEFAULT_CONFIG[k]; }
        saveConfig(config);
        fillConfigForm();
        showToast('已恢复默认配置');
      });
    }

    // Tab 切换
    document.querySelectorAll('.config-tab-btn').forEach(function (tabBtn) {
      tabBtn.addEventListener('click', function () {
        var target = this.getAttribute('data-tab');
        document.querySelectorAll('.config-tab-btn').forEach(function (b) {
          b.classList.remove('active');
        });
        this.classList.add('active');
        document.querySelectorAll('.config-tab-content').forEach(function (c) {
          c.classList.remove('active');
        });
        var content = document.getElementById('config-tab-' + target);
        if (content) content.classList.add('active');
      });
    });

    // ==========================================
    // 下载源码（独立部署版）
    // ==========================================
    (function () {
      var dlBtn = document.getElementById('download-source-btn');
      if (!dlBtn) return;

      dlBtn.addEventListener('click', function () {
        showToast('正在打包源码...');
        setTimeout(function () {
          try {
            var files = {};
            var htmlEl = document.documentElement.cloneNode(true);
            var dlBtnInClone = htmlEl.querySelector('#download-source-btn');
            if (dlBtnInClone) dlBtnInClone.parentNode.removeChild(dlBtnInClone);
            var linkEl = htmlEl.querySelector('link[rel="stylesheet"]');
            if (linkEl) linkEl.setAttribute('href', 'style.css');
            var scriptEl = htmlEl.querySelector('script[src]');
            if (scriptEl) scriptEl.setAttribute('src', 'script.js');
            files['index.html'] = '<!doctype html>\n' + htmlEl.outerHTML;

            var css = '';
            for (var i = 0; i < document.styleSheets.length; i++) {
              try {
                var rules = document.styleSheets[i].cssRules || document.styleSheets[i].rules;
                if (rules) {
                  for (var j = 0; j < rules.length; j++) {
                    css += rules[j].cssText + '\n';
                  }
                }
              } catch (e) { /* cross-origin stylesheet, skip */ }
            }
            if (css) files['style.css'] = css;

            var zipData = createSimpleZip(files);
            var blob = new Blob([zipData], { type: 'application/zip' });
            var link = document.createElement('a');
            link.download = 'tantang-checkin.zip';
            link.href = URL.createObjectURL(blob);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);
            showToast('源码已下载');
          } catch (err) {
            showToast('下载失败，请稍后重试');
          }
        }, 100);
      });

      function createSimpleZip(files) {
        var localHeaders = [];
        var centralHeaders = [];
        var offset = 0;
        var fileNames = Object.keys(files);
        for (var i = 0; i < fileNames.length; i++) {
          var name = fileNames[i];
          var content = files[name];
          var nameBytes = stringToUint8(name);
          var dataBytes = (typeof content === 'string') ? stringToUint8(content) : content;
          var crc = crc32(dataBytes);

          var local = new Uint8Array(30 + nameBytes.length + dataBytes.length);
          var lv = new DataView(local.buffer);
          lv.setUint32(0, 0x04034b50, true);
          lv.setUint16(4, 20, true);
          lv.setUint16(6, 0, true);
          lv.setUint16(8, 0, true);
          lv.setUint16(10, 0, true);
          lv.setUint16(12, 0, true);
          lv.setUint32(14, crc, true);
          lv.setUint32(18, dataBytes.length, true);
          lv.setUint32(22, dataBytes.length, true);
          lv.setUint16(26, nameBytes.length, true);
          lv.setUint16(28, 0, true);
          local.set(nameBytes, 30);
          local.set(dataBytes, 30 + nameBytes.length);
          localHeaders.push(local);

          var central = new Uint8Array(46 + nameBytes.length);
          var cv = new DataView(central.buffer);
          cv.setUint32(0, 0x02014b50, true);
          cv.setUint16(4, 20, true);
          cv.setUint16(6, 20, true);
          cv.setUint16(8, 0, true);
          cv.setUint16(10, 0, true);
          cv.setUint16(12, 0, true);
          cv.setUint16(14, 0, true);
          cv.setUint32(16, crc, true);
          cv.setUint32(20, dataBytes.length, true);
          cv.setUint32(24, dataBytes.length, true);
          cv.setUint16(28, nameBytes.length, true);
          cv.setUint16(30, 0, true);
          cv.setUint16(32, 0, true);
          cv.setUint16(34, 0, true);
          cv.setUint16(36, 0, true);
          cv.setUint32(38, 0, true);
          cv.setUint32(42, offset, true);
          central.set(nameBytes, 46);
          centralHeaders.push(central);
          offset += local.length;
        }

        var centralSize = 0;
        for (var c = 0; c < centralHeaders.length; c++) centralSize += centralHeaders[c].length;
        var endDir = new Uint8Array(22);
        var ev = new DataView(endDir.buffer);
        ev.setUint32(0, 0x06054b50, true);
        ev.setUint16(4, 0, true);
        ev.setUint16(6, 0, true);
        ev.setUint16(8, fileNames.length, true);
        ev.setUint16(10, fileNames.length, true);
        ev.setUint32(12, centralSize, true);
        ev.setUint32(16, offset, true);
        ev.setUint16(20, 0, true);

        var totalSize = offset + centralSize + 22;
        var result = new Uint8Array(totalSize);
        var pos = 0;
        for (var l = 0; l < localHeaders.length; l++) {
          result.set(localHeaders[l], pos);
          pos += localHeaders[l].length;
        }
        for (var ce = 0; ce < centralHeaders.length; ce++) {
          result.set(centralHeaders[ce], pos);
          pos += centralHeaders[ce].length;
        }
        result.set(endDir, pos);
        return result.buffer;
      }

      function stringToUint8(str) {
        var encoder = new TextEncoder();
        return encoder.encode(str);
      }

      var _crc32Table = null;
      function crc32Table() {
        if (_crc32Table) return _crc32Table;
        _crc32Table = new Uint32Array(256);
        for (var i = 0; i < 256; i++) {
          var c = i;
          for (var j = 0; j < 8; j++) {
            if (c & 1) { c = 0xEDB88320 ^ (c >>> 1); }
            else { c = c >>> 1; }
          }
          _crc32Table[i] = c >>> 0;
        }
        return _crc32Table;
      }

      function crc32(data) {
        var table = crc32Table();
        var crc = 0xFFFFFFFF;
        for (var i = 0; i < data.length; i++) {
          crc = (crc >>> 8) ^ table[(crc ^ data[i]) & 0xFF];
        }
        return (crc ^ 0xFFFFFFFF) >>> 0;
      }
    })();

  }); // DOMContentLoaded end
})();
