import { useRef, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import type { Item, UserPreferences } from "../../utils/types";
import greggsLogo from '../../assets/images/greggs-no-text-small.png'

import {usePreferenceStore} from "../stores/PreferenceStore";
import {PreferencesButton} from "../settings/PreferencesButton";
import {PreferencesPane} from "../settings/PreferencesPane";


function List({
  list,
  setList,
  highestScoreThisMonth,
  thisYear
}: {
  list: Item[];
  setList: React.Dispatch<React.SetStateAction<Item[]>>;
  highestScoreThisMonth: number;
  months: string[];
  thisYear: number;
}) {
  const itemNameRef = useRef<null | HTMLInputElement>(null);

  const {lastWinner} = usePreferenceStore(preferences => preferences);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [editingItem, setEditingItem] = useState<Item | undefined>(undefined);


  const handleAdd = (e: any) => {
    e.preventDefault();
    if (itemNameRef.current?.value === "") return;
    const newItem = {
      id: uuidv4().substr(0, 5),
      option: itemNameRef.current?.value!,
      include: true,
       allScores: {[thisYear]: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]},
      score: 0,
      active: true
    };
    const newList = [...list, newItem];
    setList(newList);
    e.target.reset();
  };

  const handleToggle = (id: string) => {
    const newList = list?.map((item) => {
      if (item.id === id) return { ...item, include: !item.include };
      else return item;
    });
    setList(newList);
  };

  const handleDelete = (id: string) => {
    const newList = list?.filter((item) => item.id !== id);
    setList(newList);
  };

    useEffect(() => {
    localStorage.setItem("SpinnerApp.list", JSON.stringify(list));
  }, [list]);

  const getItemNameForList = (item: Item) => {
    const name = item.option;

    const isCurrentHighestScore = item.allScores[thisYear][new Date().getMonth()] === highestScoreThisMonth;
    const isLastWinner = item.option === lastWinner;
    const highScoreImage = <img className="greggs-logo" src={greggsLogo} alt="greggs logo" />;
    const lastWinnerText = <span className="last-winner-text">{` <-- won last spin`}</span>


    return <span className={isCurrentHighestScore ? 'green' : ''}>
      {name}
      {isCurrentHighestScore ? highScoreImage : ""}
      {isLastWinner ? lastWinnerText : ""}
      </span>
  }

  const openModal = (e: React.MouseEvent, item?: Item) => {
    e.preventDefault();
    setEditingItem(item);
    dialogRef.current?.showModal();
  };

  const handleItemPreferenceChange = (itemId: string, preferences: UserPreferences) => {
    const newList = list?.map((item) => {
      if (item.id === itemId) return { ...item, preferences };
      else return item;
    });
    setList(newList);
    setEditingItem(prev => prev?.id === itemId ? { ...prev, preferences } : prev);
  };

  return (
    <>
      <div className="my-auto input-form mx-5">
        <form onSubmit={handleAdd} className="mb-3">
          <input ref={itemNameRef} placeholder="...add person" type="text" />
          <button type="submit">add</button>
        </form>
        {list &&
          list?.map((item) => (
            <div key={item.id} className="mb-1">
              <label className="container" key={item.id}>
                <input
                  key={item.id}
                  type="checkbox"
                  checked={item.include}
                  onChange={() => handleToggle(item.id)}
                />{" "}
                <span className="checkmark"></span>
                 {getItemNameForList(item)}
                <button
                  className="delete-button"
                  onClick={() => handleDelete(item.id)}
                >
                  X
                </button>
                <PreferencesButton showText={false} onOpen={(e) => openModal(e, item)} />
              </label>
            </div>
          ))}
      </div>
      {/* Render the pane once at the bottom of the component */}
      <PreferencesPane
        ref={dialogRef}
        item={editingItem}
        onItemPreferenceChange={handleItemPreferenceChange}
        showOnlyVictorySound={true}
      />
    </>
  );
}

export default List;
