(function() {
  // DOM refs
  const username = document.getElementById('username');
  const displayName = document.getElementById('displayName');
  const bio = document.getElementById('bio');
  const website = document.getElementById('website');
  const profilePicInput = document.getElementById('profilePic');
  const posts = document.getElementById('posts');
  const followers = document.getElementById('followers');
  const following = document.getElementById('following');
  const stories = document.getElementById('stories');

  const previewPic = document.getElementById('previewPic');
  const previewUsername = document.getElementById('previewUsername');
  const previewDisplayname = document.getElementById('previewDisplayname');
  const previewBio = document.getElementById('previewBio');
  const previewWebsite = document.getElementById('previewWebsite');
  const previewPosts = document.getElementById('previewPosts');
  const previewFollowers = document.getElementById('previewFollowers');
  const previewFollowing = document.getElementById('previewFollowing');
  const storyContainer = document.getElementById('storyContainer');
  const formError = document.getElementById('formError');

  // helper: format number with commas
  function formatNumber(num) {
    if (num === undefined || num === null || isNaN(num)) return '0';
    return Number(num).toLocaleString();
  }

  // update preview from form fields
  function updatePreview() {
    // required fields validation (username, display name, posts, followers, following)
    const required = [username, displayName, posts, followers, following];
    let valid = true;
    required.forEach(field => {
      if (!field.value.trim()) {
        valid = false;
      }
    });
    if (!valid) {
      formError.classList.add('visible');
      // but still update what we can (partial preview) — but we block full update? we'll show error but still update.
      // we choose to update anyway but mark error.
    } else {
      formError.classList.remove('visible');
    }

    // update text fields
    previewUsername.textContent = username.value.trim() || 'username';
    previewDisplayname.textContent = displayName.value.trim() || 'Display name';
    previewBio.textContent = bio.value || '';
    const websiteVal = website.value.trim();
    if (websiteVal) {
      previewWebsite.href = websiteVal.startsWith('http') ? websiteVal : 'https://' + websiteVal;
      previewWebsite.textContent = websiteVal;
      previewWebsite.style.display = 'inline-block';
    } else {
      previewWebsite.style.display = 'none';
    }

    // stats
    const postsVal = parseInt(posts.value) || 0;
    const followersVal = parseInt(followers.value) || 0;
    const followingVal = parseInt(following.value) || 0;
    previewPosts.textContent = formatNumber(postsVal);
    previewFollowers.textContent = formatNumber(followersVal);
    previewFollowing.textContent = formatNumber(followingVal);

    // story highlights
    const storyText = stories.value.trim();
    let storyItems = storyText ? storyText.split(',').map(s => s.trim()).filter(s => s) : [];
    if (storyItems.length === 0) storyItems = ['✨', '📌', '🎯']; // fallback demo
    renderStories(storyItems);
  }

  // render story circles
  function renderStories(items) {
    storyContainer.innerHTML = '';
    items.slice(0, 6).forEach(label => {
      const circle = document.createElement('div');
      circle.className = 'story-circle';
      const ring = document.createElement('div');
      ring.className = 'story-ring';
      const inner = document.createElement('div');
      inner.className = 'story-inner';
      // use emoji or first letter
      const emojiMatch = label.match(/\p{Emoji}/u);
      if (emojiMatch) {
        inner.textContent = emojiMatch[0];
      } else {
        inner.textContent = label.charAt(0).toUpperCase();
      }
      ring.appendChild(inner);
      circle.appendChild(ring);
      const labelSpan = document.createElement('span');
      labelSpan.className = 'story-label';
      labelSpan.textContent = label.length > 10 ? label.slice(0, 8)+'…' : label;
      circle.appendChild(labelSpan);
      storyContainer.appendChild(circle);
    });
  }

  // profile picture upload
  profilePicInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = function(ev) {
        previewPic.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    }
  });

  // instant update on input
  const formInputs = [username, displayName, bio, website, posts, followers, following, stories];
  formInputs.forEach(input => {
    input.addEventListener('input', updatePreview);
  });

  // update button
  document.getElementById('updatePreviewBtn').addEventListener('click', updatePreview);

  // initial render
  updatePreview();

  // if no image, keep placeholder
  // set default pic to a cute placeholder if not changed
  if (!profilePicInput.files.length) {
    // keep the SVG placeholder
  }
})();
