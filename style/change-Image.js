$(document).ready(function () {
    var imagesAndTitles = [
        // Set of images and titles for Group A
        [
            { src: 'structure-image/Teams/group-1/3-5.jpg', title: 'Team 3/5' },
            { src: 'structure-image/Teams/group-1/TE.jpg', title: 'Team TE ' },
            { src: 'structure-image/Teams/group-1/2-6.jpg', title: 'Team 2/6' },
            { src: 'structure-image/Teams/group-1/1-6.jpg', title: 'Team 1/6' }
        ],
        // Set of images and titles for Group B
        [
            { src: 'structure-image/Teams/group-2/3-3.jpg', title: 'Team 3/3' },
            { src: 'structure-image/Teams/group-2/2-2.jpg', title: 'Team 2/2' },
            { src: 'structure-image/Teams/group-2/2-4.jpg', title: 'Team 2/4' },
            { src: 'structure-image/Teams/group-2/1-2.jpg', title: 'Team 1/2' }
        ],
        // Set of images and titles for Group C
        [
            { src: 'structure-image/Teams/group-3/3-1.jpg', title: 'Team 3/1' },
            { src: 'structure-image/Teams/group-3/3-6.jpg', title: 'Team 3/6' },
            { src: 'structure-image/Teams/group-3/2-5.jpg', title: 'Team 2/5' },
            { src: 'structure-image/Teams/group-3/1-5.jpg', title: 'Team 1/5' }
        ],
        // Set of images and titles for Group D
        [
            { src: 'structure-image/Teams/group-4/3-4.jpg', title: 'Team 3/4' },
            { src: 'structure-image/Teams/group-4/2-1.jpg', title: 'Team 2/1' },
            { src: 'structure-image/Teams/group-4/1-3.jpg', title: 'Team 1/3' },
            { src: 'structure-image/Teams/group-4/1-4.jpg', title: 'Team 1/4' }
        ],
        // Set of images and titles for Card 5
        [
            { src: 'structure-image/Teams/group-5/3-2.jpg', title: 'Team 3/2' },
            { src: 'structure-image/Teams/group-5/2-3.jpg', title: 'Team 2/3' },
            { src: 'structure-image/Teams/group-5/1-1.jpg', title: 'Team 1/1' }
            // { src: 'structure-image/Teams/group-5/img-4.jpg', title: 'Logo Cup' }
        ]
    ];

    // Rotate images and titles for each card
    for (var i = 0; i < imagesAndTitles.length; i++) {
        rotateImageAndTitle(i, imagesAndTitles[i]);
    }

    function rotateImageAndTitle(cardIndex, cardImagesAndTitles) {
        var index = 0;

        function updateImageAndTitle() {
            $('.portfolio-item:eq(' + cardIndex + ') img').attr('src', cardImagesAndTitles[index].src);
            $('.portfolio-item:eq(' + cardIndex + ') .team-title').text(cardImagesAndTitles[index].title);
            index = (index + 1) % cardImagesAndTitles.length;
            setTimeout(updateImageAndTitle, 5000); // Change image and title every 5 seconds
        }

        updateImageAndTitle();
    }
});